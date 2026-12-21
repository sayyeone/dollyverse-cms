import { notFound } from 'next/navigation'
import { client, urlFor } from '@/sanity/client'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp'
import { products as defaultProducts } from '@/data/products'
import ProductDetailView from './ProductDetailView'

export const revalidate = 60

export async function generateStaticParams() {
  return defaultProducts.map((p) => ({ slug: p.slug }))
}

function mapSanityCategory(rawCat) {
  if (!rawCat) return 'Accessories'
  const lower = rawCat.toLowerCase()
  if (
    lower.includes('kaos') ||
    lower.includes('sablon') ||
    lower.includes('apparel') ||
    lower.includes('baju') ||
    lower.includes('hoodie') ||
    lower.includes('polo') ||
    lower.includes('jersey')
  ) {
    return 'Apparel'
  }
  if (lower.includes('mug') || lower.includes('tumbler') || lower.includes('drink')) {
    return 'Drinkware'
  }
  if (lower.includes('bag') || lower.includes('tas') || lower.includes('tote')) {
    return 'Bags'
  }
  return 'Accessories'
}

async function getProductBySlug(slug) {
  const localProduct = defaultProducts.find((p) => p.slug === slug || p.id === slug)

  try {
    const sanityItem = await client.fetch(
      `*[_type == "product" && (slug.current == $slug || _id == $slug)][0]`,
      { slug }
    )
    if (sanityItem) {
      const imageUrl = sanityItem.image
        ? urlFor(sanityItem.image)?.url()
        : localProduct?.imageSrc || '/product-kaos.jpg'
      return {
        id: sanityItem._id,
        slug: sanityItem.slug?.current || localProduct?.slug || slug,
        name: sanityItem.name,
        category: mapSanityCategory(sanityItem.category || localProduct?.category),
        description:
          sanityItem.description ||
          localProduct?.description ||
          'Produk custom berkualitas dari KUB Dollyverse Surabaya dengan hasil cetak tajam dan tahan lama.',
        price: sanityItem.price || localProduct?.price || 55000,
        minQty: localProduct?.minQty || 10,
        unit: localProduct?.unit || 'pcs',
        priceLabel: sanityItem.priceLabel || 'Mulai dari',
        badge: sanityItem.badge || localProduct?.badge || null,
        imageSrc: imageUrl,
        imageAlt: sanityItem.imageAlt || sanityItem.name,
        gallery: localProduct?.gallery
          ? [imageUrl, ...localProduct.gallery.filter((img) => img !== imageUrl)]
          : [imageUrl, '/gallery-produksi.jpg', '/gallery-bazar.jpg'],
        specs: localProduct?.specs || {
          material: 'Bahan pilihan berkualitas standar distro & merchandise',
          method: 'Sablon DTF / Sublimasi / Manual',
          minOrder: 'Minimal 10 pcs (Pesanan Kelompok)',
          estimate: '3 – 5 hari kerja',
          sizes: 'Tersedia berbagai ukuran & variasi',
        },
        highlights: localProduct?.highlights || [
          'Desain bebas custom sesuai identitas brand atau komunitas',
          'Hasil cetak tajam, rapi, dan awet digunakan',
          'Konsultasi desain gratis bersama tim KUB Dollyverse',
        ],
        waText:
          sanityItem.waText ||
          `Halo Dollyverse, saya ingin pesan produk: ${sanityItem.name}. Bisa bantu saya?`,
      }
    }
  } catch {
    // Fallback to local product data
  }

  return localProduct || null
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) {
    return { title: 'Produk Tidak Ditemukan — KUB Dollyverse' }
  }
  return {
    title: `${product.name} — KUB Dollyverse`,
    description: product.description,
  }
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = defaultProducts
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4)

  return (
    <>
      <Navbar activePath="/produk" />
      <main className="flex-1 bg-white">
        <ProductDetailView product={product} relatedProducts={relatedProducts} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
