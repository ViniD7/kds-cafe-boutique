import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { CartItemDetail } from "../types/api"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function calculateDiscount(originalPrice: number, currentPrice: number): number {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

export function createSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, '-');
}

const defaultHost = typeof window !== 'undefined' && window.location.hostname ? window.location.hostname : 'localhost';
const API_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || `http://${defaultHost}:5000`;

export function getImageUrl(path: string): string {
  // Check if the path is already a full URL
  if (path.startsWith('http')) {
    return path.includes('?') ? path : `${path}?v=2`;
  }
  
  // Ensure path starts with /
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  
  // Return full URL with backend base URL and cache buster
  return `${API_BASE_URL}${normalizedPath}?v=2`;
}

export function formatWhatsAppMessage(items: CartItemDetail[], total: number): string {
  let message = "KDS CAFÉS ESPECIAIS%0A%0AOlá! Gostaria de fazer o pedido dos seguintes itens:%0A-----------------------------------------------------------------------%0A";
  
  items.forEach(item => {
    message += `- ${item.name}${item.variantName ? ` (${item.variantName})` : ''} %0A     (${item.quantity}x) - ${formatCurrency(item.price * item.quantity)}%0A%0A`;
  });
  
  message += `Valor total: ${formatCurrency(total)}%0A%0AAguardo confirmação do pedido.`;
  
  return message;
}