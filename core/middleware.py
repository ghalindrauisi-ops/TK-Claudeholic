from pathlib import Path
from django.conf import settings
from django.http import FileResponse


class PublicAssetFallbackMiddleware:
    ASSET_EXTENSIONS = {".css", ".js", ".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif", ".ico", ".json", ".woff2", ".woff", ".ttf"}

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        path = request.path.lstrip("/")
        if path and not path.startswith("api/") and not path.startswith("admin/") and not path.startswith("static/"):
            ext = Path(path).suffix.lower()
            if ext in self.ASSET_EXTENSIONS:
                for folder in [settings.BASE_DIR / "static", settings.BASE_DIR / "public"]:
                    candidate = folder / path
                    if candidate.exists() and candidate.is_file():
                        return FileResponse(open(candidate, "rb"))
        return self.get_response(request)