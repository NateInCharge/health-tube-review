#!/usr/bin/env node

/**
 * Upload workflow artifacts to Cloudflare R2
 * Usage: node scripts/upload-artifact.js <workflow-id> <stage> <file-path>
 * Example: node scripts/upload-artifact.js wf_20260202_220129 script /path/to/script.md
 */

import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { readFileSync } from "fs";
import path from "path";

const R2_ACCOUNT_ID = process.env.R2_ACCOUNT_ID || process.env.CLOUDFLARE_ACCOUNT_ID;
const R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID;
const R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY || process.env.AWS_SECRET_ACCESS_KEY;
const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME || "health-tube-artifacts";

const s3Client = new S3Client({
  region: "auto",
  endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: R2_ACCESS_KEY_ID || "",
    secretAccessKey: R2_SECRET_ACCESS_KEY || "",
  },
});

async function uploadArtifact(workflowId: string, stage: string, filePath: string) {
  const key = `wf/${workflowId}/${stage}.md`;
  const content = readFileSync(filePath, "utf-8");
  
  const command = new PutObjectCommand({
    Bucket: R2_BUCKET_NAME,
    Key: key,
    Body: content,
    ContentType: "text/markdown",
  });
  
  await s3Client.send(command);
  console.log(`✓ Uploaded: ${key}`);
}

// CLI interface
const [workflowId, stage, filePath] = process.argv.slice(2);

if (!workflowId || !stage || !filePath) {
  console.error("Usage: node scripts/upload-artifact.js <workflow-id> <stage> <file-path>");
  console.error("Example: node scripts/upload-artifact.js wf_20260202_220129 script ./script.md");
  process.exit(1);
}

uploadArtifact(workflowId, stage, filePath)
  .then(() => {
    console.log("Upload complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Upload failed:", error);
    process.exit(1);
  });
