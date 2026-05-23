import { Product } from '../app/types/index';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600">{product.description}</p>
        <p className="text-lg font-bold mt-2">Rp {product.price.toLocaleString()}</p>
        <p className="text-sm">Stok: {product.stock}</p>
      </CardContent>
      <CardFooter>
        <Button onClick={() => onAddToCart(product)} disabled={product.stock <= 0}>
          <ShoppingCart className="mr-2 h-4 w-4" /> Tambah ke Keranjang
        </Button>
      </CardFooter>
    </Card>
  );
};