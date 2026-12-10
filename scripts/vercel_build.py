"""Vercel build hook: apply pending Django migrations and collect static files."""

import os
import subprocess
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent


def run_step(args, env=None):
    print(f"[vercel_build] Running: {' '.join(args)}", flush=True)
    subprocess.run(args, cwd=str(ROOT_DIR), env=env, check=True)


def main():
    db_url = (
        os.environ.get("DATABASE_URL_UNPOOLED", "").strip()
        or os.environ.get("DATABASE_URL", "").strip()
    )
    env = os.environ.copy()

    if db_url:
        env["DATABASE_URL"] = db_url
        source_name = (
            "DATABASE_URL_UNPOOLED"
            if os.environ.get("DATABASE_URL_UNPOOLED", "").strip()
            else "DATABASE_URL"
        )
        print(f"[vercel_build] Applying migrations using {source_name}...", flush=True)
        run_step([sys.executable, "manage.py", "migrate", "--noinput"], env=env)
        print("[vercel_build] Ensuring initial SI INFO catalog is seeded...", flush=True)
        run_step([sys.executable, "manage.py", "seed_opportunities", "--only-if-unseeded"], env=env)
    else:
        print(
            "[vercel_build] DATABASE_URL not set; skipping database migrations.",
            flush=True,
        )

    run_step([sys.executable, "manage.py", "collectstatic", "--noinput"], env=env)


if __name__ == "__main__":
    main()
