from django.core.management.base import BaseCommand

from core.catalog_seed import seed_initial_opportunities


class Command(BaseCommand):
    help = "Seed 18 katalog awal SI INFO ke tabel Opportunity secara idempoten."

    def add_arguments(self, parser):
        parser.add_argument(
            "--only-if-unseeded",
            action="store_true",
            help="Lewati jika katalog awal sudah pernah di-seed sebelumnya.",
        )

    def handle(self, *args, **options):
        result = seed_initial_opportunities(only_if_unseeded=bool(options.get("only_if_unseeded")))
        if result["already_seeded"]:
            self.stdout.write(
                self.style.NOTICE("Katalog awal SI INFO sudah pernah di-seed; tidak ada perubahan.")
            )
            return
        self.stdout.write(
            self.style.SUCCESS(
                f"Seed katalog SI INFO selesai: {result['created']} dibuat, {result['skipped']} sudah ada."
            )
        )
