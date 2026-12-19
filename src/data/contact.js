// src/data/contact.js

export const WA_NUMBER = '6281234567890'

export const locations = [
  {
    id: 'balai-rw',
    name: 'Balai RW 12 Putat Jaya',
    badge: 'Workshop Utama',
    address: 'Jl. Putat Jaya Timur, RW 12, Kel. Putat Jaya, Kec. Sawahan, Surabaya, Jawa Timur 60255',
    hours: 'Senin – Sabtu, 09.00 – 17.00 WIB',
    services: ['Sablon DTF', 'Sublimasi', 'Custom Merchandise'],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Balai+RW+12+Putat+Jaya+Sawahan+Surabaya',
    mapsEmbed: 'https://maps.google.com/maps?q=Balai+RW+12+Putat+Jaya,+Sawahan,+Surabaya&hl=id&z=16&output=embed',
  },
  {
    id: 'wisma-barbara',
    name: 'Eks-Wisma Barbara Lt. 3',
    badge: 'Sentra Produksi & Pelatihan',
    address: 'Sentra UKM Eks-Wisma Barbara Lt. 3, Kel. Putat Jaya, Kec. Sawahan, Surabaya, Jawa Timur 60255',
    hours: 'Senin – Sabtu, 09.00 – 17.00 WIB',
    services: ['Sablon Manual', 'Pelatihan Sablon', 'Produksi Komunitas'],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Eks+Wisma+Barbara+Putat+Jaya+Sawahan+Surabaya',
    mapsEmbed: 'https://maps.google.com/maps?q=Wisma+Barbara+Putat+Jaya,+Sawahan,+Surabaya&hl=id&z=16&output=embed',
  },
]

export const socials = [
  {
    id: 'instagram',
    label: 'Instagram',
    icon: 'Instagram',
    url: 'https://instagram.com/dollyverse.id',
    handle: '@dollyverse.id',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    icon: 'Youtube',
    url: 'https://youtube.com/@dollyverse',
    handle: '@dollyverse',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: 'MessageCircle',
    url: `https://wa.me/${WA_NUMBER}`,
    handle: '+62 812-3456-7890',
  },
]

export const marketplaces = [
  {
    id: 'shopee',
    label: 'Shopee Official Store',
    url: 'https://shopee.co.id',
  },
  {
    id: 'tokopedia',
    label: 'Tokopedia Official Store',
    url: 'https://www.tokopedia.com',
  },
]

export function buildWaUrl(text = 'Halo Dollyverse, saya ingin bertanya. Bisa bantu saya?') {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
}
