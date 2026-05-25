import { NextResponse } from 'next/server';
import { execSync } from 'child_process';

export async function GET() {
  try {
    const output = execSync('cd /home/dusk/.hermes/profiles/funic/funic-web-repo && git rev-parse --abbrev-ref HEAD 2>/dev/null && git log --oneline -5 2>/dev/null', { encoding: 'utf-8' });
    return NextResponse.json({ git: output.trim(), status: 'ok' });
  } catch {
    return NextResponse.json({ status: 'git unavailable' });
  }
}