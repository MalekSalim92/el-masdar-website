import { createClient } from "@sanity/client";

export const sanityClient = createClient({
  projectId: "jttruc3g", // from Sanity Studio
  dataset: "production", // or your dataset name
  useCdn: true,
  apiVersion: "2025-11-20",
});
