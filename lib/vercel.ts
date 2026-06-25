import crypto from "crypto";

const TEAM_ID = process.env.VERCEL_TEAM_ID!;
const TOKEN = process.env.VERCEL_TOKEN!;

export interface DeployFile {
  path: string; // relative path e.g. "app/layout.tsx"
  content: Buffer;
}

export async function uploadFile(content: Buffer): Promise<string> {
  const sha = crypto.createHash("sha1").update(content).digest("hex");

  const res = await fetch(
    `https://api.vercel.com/v2/files?teamId=${TEAM_ID}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/octet-stream",
        "x-now-digest": sha,
        "x-now-size": String(content.length),
      },
      body: content as unknown as BodyInit,
    }
  );

  if (res.status !== 200 && res.status !== 201) {
    const text = await res.text();
    throw new Error(`File upload failed (${res.status}): ${text}`);
  }

  return sha;
}

export async function createDeployment(
  projectName: string,
  files: { file: string; sha: string; size: number }[]
): Promise<{ id: string; url: string }> {
  const res = await fetch(
    `https://api.vercel.com/v13/deployments?teamId=${TEAM_ID}&forceNew=1`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: projectName,
        files,
        projectSettings: {
          framework: "nextjs",
          installCommand: null,
          buildCommand: null,
          outputDirectory: null,
        },
        target: "production",
      }),
    }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Deployment creation failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  return { id: data.id, url: data.url };
}

export async function pollDeployment(
  deploymentId: string
): Promise<"READY" | "ERROR"> {
  const maxAttempts = 60;
  for (let i = 0; i < maxAttempts; i++) {
    await new Promise((r) => setTimeout(r, 5000));

    const res = await fetch(
      `https://api.vercel.com/v13/deployments/${deploymentId}?teamId=${TEAM_ID}`,
      {
        headers: { Authorization: `Bearer ${TOKEN}` },
      }
    );

    if (!res.ok) continue;

    const data = await res.json();
    const state: string = data.readyState ?? data.status ?? "";

    if (state === "READY") return "READY";
    if (state === "ERROR" || state === "CANCELED") return "ERROR";
  }
  return "ERROR";
}

export async function disableSSO(projectName: string): Promise<void> {
  await fetch(
    `https://api.vercel.com/v9/projects/${projectName}?teamId=${TEAM_ID}`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ssoProtection: null }),
    }
  );
}
