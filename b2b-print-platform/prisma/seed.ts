import { PrismaClient, UserRole, OrgType, CategoryType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('DemoPass@2026!', 12);

  const categoriesData = [
    {
      name: 'Ink-Based Printing Devices',
      slug: 'ink-based-printing-devices',
      type: CategoryType.DEVICE,
      description: 'High-efficiency liquid-ink office printers and departmental color units.',
    },
    {
      name: 'Laser Printing Devices',
      slug: 'laser-printing-devices',
      type: CategoryType.DEVICE,
      description: 'Monochrome and color dry-toner laser printers for high-volume enterprise workflows.',
    },
    {
      name: 'Multifunction Printing Devices',
      slug: 'multifunction-printing-devices',
      type: CategoryType.DEVICE,
      description: 'All-in-one print, scan, copy, and network document systems for workgroups.',
    },
    {
      name: 'Large-Format Printing Devices',
      slug: 'large-format-printing-devices',
      type: CategoryType.DEVICE,
      description: 'Wide-format plotters and technical drawing printers for engineering and design teams.',
    },
    {
      name: 'Document Scanning Equipment',
      slug: 'document-scanning-equipment',
      type: CategoryType.DEVICE,
      description: 'High-speed duplex sheet-fed and flatbed archival scanners.',
    },
    {
      name: 'Printing Consumables',
      slug: 'printing-consumables',
      type: CategoryType.CONSUMABLE,
      description: 'Compatible toner cartridges, ink reservoirs, drum units, and fuser assemblies.',
    },
    {
      name: 'Office Printing Solutions',
      slug: 'office-printing-solutions',
      type: CategoryType.SERVICE,
      description: 'Annual maintenance contracts (AMC), fleet audits, and on-site repair services.',
    },
  ];

  for (const cat of categoriesData) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  await prisma.user.upsert({
    where: { email: 'admin@printgrid-b2b.example' },
    update: {},
    create: {
      email: 'admin@printgrid-b2b.example',
      fullName: 'Aarav Sharma',
      passwordHash,
      role: UserRole.ADMIN,
    },
  });

  await prisma.user.upsert({
    where: { email: 'procurement@northstar-logistics.example' },
    update: {},
    create: {
      email: 'procurement@northstar-logistics.example',
      fullName: 'Meera Nair',
      passwordHash,
      role: UserRole.BUSINESS,
      organization: {
        create: {
          companyName: 'Northstar Freight & Logistics Ltd.',
          gstin: '07AAACN1234F1Z5',
          orgType: OrgType.CORPORATE_BUYER,
          contactPhone: '+91-11-4000-1100',
          city: 'New Delhi',
          state: 'Delhi',
          address: 'Plot 42, Okhla Industrial Estate Phase III',
          description: 'Regional supply chain operations with 85+ networked office printing units.',
          isVerified: true,
        },
      },
    },
  });

  const providerUser = await prisma.user.upsert({
    where: { email: 'ops@metroprint-care.example' },
    update: {},
    create: {
      email: 'ops@metroprint-care.example',
      fullName: 'Vikramaditya Rao',
      passwordHash,
      role: UserRole.PROVIDER,
      organization: {
        create: {
          companyName: 'MetroPrint Technical Services',
          gstin: '27AABCM5678K1Z2',
          orgType: OrgType.SERVICE_PROVIDER,
          contactPhone: '+91-22-4000-2200',
          city: 'Mumbai',
          state: 'Maharashtra',
          address: 'Unit 18, Andheri East Commercial Hub',
          description: 'Independent multi-vendor laser and multifunction printer maintenance specialists.',
          isVerified: true,
        },
      },
    },
    include: { organization: true },
  });

  const supplierUser = await prisma.user.upsert({
    where: { email: 'sales@apex-consumables.example' },
    update: {},
    create: {
      email: 'sales@apex-consumables.example',
      fullName: 'Rohan Deshmukh',
      passwordHash,
      role: UserRole.SUPPLIER,
      organization: {
        create: {
          companyName: 'Apex Office Consumables Wholesale',
          gstin: '29AADCA9012M1Z8',
          orgType: OrgType.WHOLESALE_SUPPLIER,
          contactPhone: '+91-80-4000-3300',
          city: 'Bengaluru',
          state: 'Karnataka',
          address: 'Sector 4, Peenya Industrial Area',
          description: 'Bulk distributor of generic toner modules, imaging drums, and archival paper.',
          isVerified: true,
        },
      },
    },
    include: { organization: true },
  });

  const serviceCategory = await prisma.category.findUnique({
    where: { slug: 'office-printing-solutions' },
  });
  const consumableCategory = await prisma.category.findUnique({
    where: { slug: 'printing-consumables' },
  });

  if (providerUser.organization && serviceCategory) {
    await prisma.serviceOffering.create({
      data: {
        orgId: providerUser.organization.id,
        categoryId: serviceCategory.id,
        title: 'Comprehensive Enterprise Laser & MFP Annual Maintenance (AMC)',
        description: 'Preventive quarterly servicing, fuser replacement, and 4-hour emergency on-site response.',
        slaHours: 4,
        coverageArea: 'Mumbai, Pune, Delhi NCR',
        isFeatured: true,
      },
    });
  }

  if (supplierUser.organization && consumableCategory) {
    await prisma.serviceOffering.create({
      data: {
        orgId: supplierUser.organization.id,
        categoryId: consumableCategory.id,
        title: 'Bulk High-Yield Monochrome Toner & Drum Supply',
        description: 'Wholesale pallet pricing for enterprise fleets (minimum order 25 units).',
        slaHours: 24,
        coverageArea: 'Pan-India Dispatch',
        isFeatured: true,
      },
    });
  }

  console.log('Brand-neutral B2B database seeded successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
