from django.core.management.base import BaseCommand

from vendor.models import Vendor
from product.models import Product
from course.models import Course
from certification.models import Certification

from vendor_product_mapping.models import VendorProductMapping
from product_course_mapping.models import ProductCourseMapping
from course_certification_mapping.models import CourseCertificationMapping


class Command(BaseCommand):
    help = "Seed database with sample data"

    def handle(self, *args, **kwargs):

        self.stdout.write("Seeding data...")

        # --------------------
        # Vendors
        # --------------------
        vendors_data = [
            {"name": "Microsoft Learning", "code": "V001", "description": "Official Microsoft training partner"},
            {"name": "AWS Training", "code": "V002", "description": "Amazon cloud training provider"},
            {"name": "Google Cloud Skills", "code": "V003", "description": "Google cloud certification training"},
            {"name": "Coursera Partner", "code": "V004", "description": "Online learning vendor"},
            {"name": "Udemy Business", "code": "V005", "description": "Enterprise training vendor"},
        ]

        vendors = []

        for data in vendors_data:
            vendor, created = Vendor.objects.get_or_create(**data)
            vendors.append(vendor)

        self.stdout.write(self.style.SUCCESS("Vendors ready"))


        # --------------------
        # Products
        # --------------------
        products_data = [
            {"name": "Azure Cloud Learning Path", "code": "P001", "description": "Microsoft Azure training"},
            {"name": "AWS Cloud Learning Path", "code": "P002", "description": "Amazon Web Services training"},
            {"name": "Google Cloud Engineer Path", "code": "P003", "description": "Google Cloud training"},
            {"name": "Full Stack Developer Program", "code": "P004", "description": "Web development training"},
            {"name": "Data Science Career Track", "code": "P005", "description": "Data science program"},
        ]

        products = []

        for data in products_data:
            product, created = Product.objects.get_or_create(**data)
            products.append(product)

        self.stdout.write(self.style.SUCCESS("Products ready"))


        # --------------------
        # Courses
        # --------------------
        courses_data = [
            {"name": "Introduction to Microsoft Azure", "code": "C001", "description": "Azure basics"},
            {"name": "AWS Fundamentals", "code": "C002", "description": "Core AWS services"},
            {"name": "Google Cloud Foundations", "code": "C003", "description": "GCP basics"},
            {"name": "Django REST API Development", "code": "C004", "description": "Build APIs using DRF"},
            {"name": "Machine Learning with Python", "code": "C005", "description": "ML algorithms using Python"},
        ]

        courses = []

        for data in courses_data:
            course, created = Course.objects.get_or_create(**data)
            courses.append(course)

        self.stdout.write(self.style.SUCCESS("Courses ready"))


        # --------------------
        # Certifications
        # --------------------
        certifications_data = [
            {"name": "Microsoft Azure Fundamentals", "code": "CR001", "description": "Azure beginner certification"},
            {"name": "AWS Certified Cloud Practitioner", "code": "CR002", "description": "AWS beginner certification"},
            {"name": "Google Associate Cloud Engineer", "code": "CR003", "description": "Google Cloud certification"},
            {"name": "Certified Django Developer", "code": "CR004", "description": "Django backend certification"},
            {"name": "Machine Learning Professional", "code": "CR005", "description": "ML certification"},
        ]

        certifications = []

        for data in certifications_data:
            cert, created = Certification.objects.get_or_create(**data)
            certifications.append(cert)

        self.stdout.write(self.style.SUCCESS("Certifications ready"))


        # --------------------
        # Vendor → Product Mapping
        # --------------------
        for i in range(5):
            VendorProductMapping.objects.get_or_create(
                vendor=vendors[i],
                product=products[i],
                defaults={"primary_mapping": True}
            )

        self.stdout.write(self.style.SUCCESS("Vendor-Product mappings ready"))


        # --------------------
        # Product → Course Mapping
        # --------------------
        for i in range(5):
            ProductCourseMapping.objects.get_or_create(
                product=products[i],
                course=courses[i],
                defaults={"primary_mapping": True}
            )

        self.stdout.write(self.style.SUCCESS("Product-Course mappings ready"))


        # --------------------
        # Course → Certification Mapping
        # --------------------
        for i in range(5):
            CourseCertificationMapping.objects.get_or_create(
                course=courses[i],
                certification=certifications[i],
                defaults={"primary_mapping": True}
            )

        self.stdout.write(self.style.SUCCESS("Course-Certification mappings ready"))


        self.stdout.write(self.style.SUCCESS("Database seeded successfully"))