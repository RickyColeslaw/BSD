import { getCommuteMetrics } from "@/lib/services/commute-service";
import { getNearbyPlaces } from "@/lib/services/nearby-places-service";
import { getPropertyById } from "@/lib/services/property-service";
import { getPublicSafetyContext } from "@/lib/services/public-safety-service";
import { getSchoolZone } from "@/lib/services/school-zone-service";
import { getLifestyleSummary } from "@/lib/services/lifestyle-service";
import { getVotingZone } from "@/lib/services/voting-zone-service";
import { ComparisonRow, PropertyReport } from "@/lib/types";
import { formatDistance } from "@/lib/utils";

export async function buildPropertyReport(propertyId: string): Promise<PropertyReport | null> {
  const property = await getPropertyById(propertyId);
  if (!property) {
    return null;
  }

  const [amenities, schoolZone, votingZone, publicSafety, commute, lifestyle] = await Promise.all([
    getNearbyPlaces(propertyId),
    getSchoolZone(propertyId),
    getVotingZone(propertyId),
    getPublicSafetyContext(propertyId),
    getCommuteMetrics(propertyId),
    getLifestyleSummary(propertyId)
  ]);

  return {
    property,
    amenities,
    schoolZone,
    votingZone,
    publicSafety,
    commute,
    lifestyle,
    generatedAt: new Date().toISOString()
  };
}

export async function buildComparisonRows(propertyIds: string[]): Promise<ComparisonRow[]> {
  const reports = (await Promise.all(propertyIds.map(buildPropertyReport))).filter(Boolean) as PropertyReport[];

  const rows: ComparisonRow[] = [
    {
      key: "price",
      label: "Price guide",
      values: Object.fromEntries(reports.map((report) => [report.property.id, { label: "Price guide", value: report.property.priceLabel }]))
    },
    {
      key: "publicSafety",
      label: "Public safety context",
      values: Object.fromEntries(reports.map((report) => [report.property.id, { label: "Public safety context", value: report.publicSafety.overview }]))
    },
    {
      key: "schoolZone",
      label: "School zone",
      values: Object.fromEntries(
        reports.map((report) => [report.property.id, { label: "School zone", value: `${report.schoolZone.elementary} / ${report.schoolZone.secondary}` }])
      )
    },
    {
      key: "votingZone",
      label: "Voting district",
      values: Object.fromEntries(reports.map((report) => [report.property.id, { label: "Voting district", value: report.votingZone.cityWard }]))
    },
    {
      key: "elementary",
      label: "Nearest elementary school",
      values: Object.fromEntries(
        reports.map((report) => {
          const place = report.amenities.find((item) => item.type === "elementarySchool");
          return [
            report.property.id,
            {
              label: "Nearest elementary school",
              value: place ? `${place.name} - ${formatDistance(place.distanceKm)}` : "N/A",
              numericValue: place?.distanceKm
            }
          ];
        })
      )
    },
    {
      key: "highSchool",
      label: "Nearest high school",
      values: Object.fromEntries(
        reports.map((report) => {
          const place = report.amenities.find((item) => item.type === "highSchool");
          return [
            report.property.id,
            {
              label: "Nearest high school",
              value: place ? `${place.name} - ${formatDistance(place.distanceKm)}` : "N/A",
              numericValue: place?.distanceKm
            }
          ];
        })
      )
    },
    {
      key: "grocery",
      label: "Nearest grocery store",
      values: Object.fromEntries(
        reports.map((report) => {
          const place = report.amenities.find((item) => item.type === "grocery");
          return [
            report.property.id,
            {
              label: "Nearest grocery store",
              value: place ? `${place.name} - ${formatDistance(place.distanceKm)}` : "N/A",
              numericValue: place?.distanceKm
            }
          ];
        })
      )
    },
    {
      key: "policeStation",
      label: "Nearest police station",
      values: Object.fromEntries(
        reports.map((report) => {
          const place = report.amenities.find((item) => item.type === "policeStation");
          return [
            report.property.id,
            {
              label: "Nearest police station",
              value: place ? `${place.name} - ${formatDistance(place.distanceKm)}` : "N/A",
              numericValue: place?.distanceKm
            }
          ];
        })
      )
    },
    {
      key: "ttcStation",
      label: "TTC station distance",
      values: Object.fromEntries(
        reports.map((report) => [
          report.property.id,
          {
            label: "TTC station distance",
            value: formatDistance(report.commute.nearestSubwayKm),
            numericValue: report.commute.nearestSubwayKm
          }
        ])
      )
    },
    {
      key: "busStop",
      label: "Bus stop distance",
      values: Object.fromEntries(
        reports.map((report) => [
          report.property.id,
          {
            label: "Bus stop distance",
            value: formatDistance(report.commute.nearestBusStopKm),
            numericValue: report.commute.nearestBusStopKm
          }
        ])
      )
    },
    {
      key: "union",
      label: "Commute to Union Station",
      values: Object.fromEntries(
        reports.map((report) => [
          report.property.id,
          {
            label: "Commute to Union Station",
            value: `${report.commute.unionStationTransitMinutes} min by TTC`,
            numericValue: report.commute.unionStationTransitMinutes
          }
        ])
      )
    },
    {
      key: "drive",
      label: "Driving time downtown",
      values: Object.fromEntries(
        reports.map((report) => [
          report.property.id,
          {
            label: "Driving time downtown",
            value: `${report.commute.downtownDriveMinutes} min`,
            numericValue: report.commute.downtownDriveMinutes
          }
        ])
      )
    },
    {
      key: "lifestyle",
      label: "Lifestyle fit",
      values: Object.fromEntries(
        reports.map((report) => [
          report.property.id,
          {
            label: "Lifestyle fit",
            value: `${report.lifestyle.fitLabel}. ${report.lifestyle.summary}`
          }
        ])
      )
    }
  ];

  rows.forEach((row) => {
    const numericEntries = Object.entries(row.values).filter(([, metric]) => typeof metric.numericValue === "number");
    if (!numericEntries.length) {
      return;
    }

    const minValue = Math.min(...numericEntries.map(([, metric]) => metric.numericValue as number));
    numericEntries.forEach(([propertyId, metric]) => {
      if (metric.numericValue === minValue) {
        row.values[propertyId] = { ...metric, highlight: "best" };
      }
    });
  });

  return rows;
}
