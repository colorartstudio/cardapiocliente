
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import type { Product, Category, CartItem } from './types';

// MOCK DATA
const categories: Category[] = ['Tortas Doces', 'Salgados', 'Frituras', 'Bebidas'];

const mockProducts: Product[] = [
  { id: 1, name: 'Torta Holandesa', description: 'Creme holandês com cobertura de chocolate e biscoitos.', price: 65.00, category: 'Tortas Doces', imageUrl: 'https://picsum.photos/id/102/400/300', size: 'M', unit: 'un' },
  { id: 2, name: 'Coxinha de Frango', description: 'Massa crocante com recheio cremoso de frango desfiado.', price: 8.00, category: 'Salgados', imageUrl: 'https://picsum.photos/id/103/400/300', unit: 'un' },
  { id: 3, name: 'Bolinha de Queijo', description: 'Deliciosa bolinha recheada com queijo mussarela.', price: 75.00, category: 'Frituras', imageUrl: 'https://picsum.photos/id/104/400/300', unit: '100 un' },
  { id: 4, name: 'Suco de Laranja Natural', description: 'Feito com laranjas frescas, sem adição de açúcar.', price: 9.00, category: 'Bebidas', imageUrl: 'https://picsum.photos/id/106/400/300', size: 'M' },
  { id: 5, name: 'Torta de Limão', description: 'Mousse de limão com merengue suíço e base de biscoito.', price: 55.00, category: 'Tortas Doces', imageUrl: 'https://picsum.photos/id/108/400/300', size: 'P', unit: 'un' },
  { id: 6, name: 'Empada de Palmito', description: 'Massa que derrete na boca com recheio cremoso de palmito.', price: 9.50, category: 'Salgados', imageUrl: 'https://picsum.photos/id/110/400/300', unit: 'un' },
  { id: 7, name: 'Pastel de Carne', description: 'Massa fina e crocante com recheio de carne moída.', price: 8.50, category: 'Frituras', imageUrl: 'https://picsum.photos/id/112/400/300', unit: 'un' },
  { id: 8, name: 'Refrigerante Lata', description: 'Diversos sabores disponíveis.', price: 5.00, category: 'Bebidas', imageUrl: 'https://picsum.photos/id/115/400/300', unit: 'un' },
];

// --- HELPER & UI COMPONENTS (Defined outside App to prevent re-creation on re-renders) ---

const ShoppingCartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

interface ProductCardProps {
    product: Product;
    onAddToCart: (productId: number) => void;
}
const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 group">
        <div className="h-48 overflow-hidden">
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <div className="p-4 flex flex-col flex-grow">
            <h3 className="text-lg font-semibold text-stone-800 font-serif">{product.name}</h3>
            {product.description && <p className="text-sm text-stone-600 mt-1 flex-grow">{product.description}</p>}
            <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold text-amber-900">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                    {product.unit && <span className="text-xs font-normal text-stone-500"> / {product.unit}</span>}
                </span>
                <button
                    onClick={() => onAddToCart(product.id)}
                    className="bg-amber-800 text-white px-4 py-2 rounded-full hover:bg-amber-900 transition-colors text-sm font-semibold"
                >
                    Adicionar
                </button>
            </div>
        </div>
    </div>
);

interface CartSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    cartItems: CartItem[];
    products: Product[];
    onUpdateQuantity: (productId: number, newQuantity: number) => void;
    onRemoveItem: (productId: number) => void;
}
const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, cartItems, products, onUpdateQuantity, onRemoveItem }) => {
    const [view, setView] = useState<'cart' | 'checkout'>('cart');
    
    const subtotal = useMemo(() => {
        return cartItems.reduce((total, item) => {
            const product = products.find(p => p.id === item.productId);
            return total + (product ? product.price * item.quantity : 0);
        }, 0);
    }, [cartItems, products]);

    const getProductById = (id: number) => products.find(p => p.id === id);

    useEffect(() => {
        if (isOpen) {
            setView('cart'); // Reset to cart view when opened
        }
    }, [isOpen]);

    return (
        <div className={`fixed top-0 right-0 h-full w-full md:w-96 lg:w-1/3 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} z-50 flex flex-col`}>
            <div className="p-4 flex justify-between items-center border-b">
                <h2 className="text-2xl font-bold font-serif text-stone-800">{view === 'cart' ? 'Seu Pedido' : 'Finalizar Pedido'}</h2>
                <button onClick={onClose} className="p-2 rounded-full hover:bg-stone-100">
                    <CloseIcon className="w-6 h-6 text-stone-600" />
                </button>
            </div>

            {view === 'cart' && (
                <>
                    <div className="flex-grow overflow-y-auto p-4 space-y-4">
                        {cartItems.length === 0 ? (
                            <p className="text-stone-500 text-center mt-8">Seu carrinho está vazio.</p>
                        ) : (
                            cartItems.map(item => {
                                const product = getProductById(item.productId);
                                if (!product) return null;
                                return (
                                    <div key={item.productId} className="flex items-center space-x-4">
                                        <img src={product.imageUrl} alt={product.name} className="w-20 h-20 rounded-md object-cover" />
                                        <div className="flex-grow">
                                            <h4 className="font-semibold text-stone-800">{product.name}</h4>
                                            <p className="text-sm text-amber-900 font-bold">R$ {(product.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <button onClick={() => onUpdateQuantity(item.productId, Math.max(1, item.quantity - 1))} className="w-7 h-7 bg-stone-200 rounded-full font-bold text-stone-700">-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)} className="w-7 h-7 bg-stone-200 rounded-full font-bold text-stone-700">+</button>
                                        </div>
                                        <button onClick={() => onRemoveItem(item.productId)} className="text-red-500 hover:text-red-700">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </div>
                                );
                            })
                        )}
                    </div>
                    <div className="p-4 border-t space-y-4 bg-stone-50">
                        <div className="flex justify-between font-semibold text-lg">
                            <span>Subtotal</span>
                            <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                        </div>
                        <button 
                            onClick={() => setView('checkout')}
                            disabled={cartItems.length === 0}
                            className="w-full bg-amber-800 text-white py-3 rounded-lg font-bold hover:bg-amber-900 transition-colors disabled:bg-stone-300 disabled:cursor-not-allowed">
                            Finalizar Compra
                        </button>
                    </div>
                </>
            )}

            {view === 'checkout' && (
                <div className="flex-grow overflow-y-auto p-6 space-y-6">
                    <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4" role="alert">
                        <p className="font-bold">Atenção ao Horário de Encomendas</p>
                        <p>Pedidos devem ser feitos com um dia de antecedência ou antes das 10:00 da manhã do dia atual.</p>
                    </div>
                     {subtotal > 200 && (
                         <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4" role="alert">
                            <p className="font-bold">Retirada de Pedidos Grandes</p>
                            <p>Para pedidos acima de R$ 200,00 com opção de retirada, é necessário o pagamento antecipado de 50%.</p>
                        </div>
                    )}
                    <form className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-stone-700">Nome Completo</label>
                            <input type="text" id="name" className="mt-1 block w-full px-3 py-2 bg-white border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-800 focus:border-amber-800" required />
                        </div>
                        <div>
                            <label htmlFor="whatsapp" className="block text-sm font-medium text-stone-700">WhatsApp</label>
                            <input type="tel" id="whatsapp" className="mt-1 block w-full px-3 py-2 bg-white border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-800 focus:border-amber-800" placeholder="(XX) XXXXX-XXXX" required />
                        </div>
                         <div>
                            <label htmlFor="address" className="block text-sm font-medium text-stone-700">Endereço de Entrega</label>
                            <textarea id="address" rows={3} className="mt-1 block w-full px-3 py-2 bg-white border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-800 focus:border-amber-800" required></textarea>
                        </div>
                        <div>
                            <h4 className="text-md font-medium text-stone-700 mb-2">Método de Pagamento</h4>
                            <div className="space-y-2">
                                <label className="flex items-center p-3 border rounded-md has-[:checked]:bg-amber-100 has-[:checked]:border-amber-800">
                                    <input type="radio" name="payment" className="h-4 w-4 text-amber-800 focus:ring-amber-800" />
                                    <span className="ml-3 text-stone-700">PIX</span>
                                </label>
                                <label className="flex items-center p-3 border rounded-md has-[:checked]:bg-amber-100 has-[:checked]:border-amber-800">
                                    <input type="radio" name="payment" className="h-4 w-4 text-amber-800 focus:ring-amber-800" />
                                    <span className="ml-3 text-stone-700">Cartão de Crédito/Débito</span>
                                </label>
                                <label className="flex items-center p-3 border rounded-md has-[:checked]:bg-amber-100 has-[:checked]:border-amber-800">
                                    <input type="radio" name="payment" className="h-4 w-4 text-amber-800 focus:ring-amber-800" />
                                    <span className="ml-3 text-stone-700">Dinheiro</span>
                                </label>
                            </div>
                        </div>
                    </form>
                    <div className="p-4 border-t mt-auto space-y-4 bg-stone-50 -mx-6 -mb-6">
                        <button 
                            onClick={() => alert('Pedido enviado para confirmação no WhatsApp!')}
                            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition-colors">
                            Confirmar Pedido via WhatsApp
                        </button>
                        <button 
                            onClick={() => setView('cart')}
                            className="w-full text-center text-stone-600 font-semibold py-2">
                            Voltar ao Carrinho
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};


// --- MAIN APP COMPONENT ---

export default function App() {
    const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const handleAddToCart = useCallback((productId: number) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.productId === productId);
            if (existingItem) {
                return prevItems.map(item =>
                    item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevItems, { productId, quantity: 1 }];
        });

        const product = mockProducts.find(p => p.id === productId);
        setToastMessage(`${product?.name} adicionado ao carrinho!`);
        setTimeout(() => setToastMessage(null), 3000);

    }, []);

    const handleUpdateQuantity = useCallback((productId: number, newQuantity: number) => {
        if (newQuantity <= 0) {
            handleRemoveItem(productId);
        } else {
            setCartItems(prevItems =>
                prevItems.map(item =>
                    item.productId === productId ? { ...item, quantity: newQuantity } : item
                )
            );
        }
    }, []);

    const handleRemoveItem = useCallback((productId: number) => {
        setCartItems(prevItems => prevItems.filter(item => item.productId !== productId));
    }, []);

    const filteredProducts = useMemo(() => {
        if (selectedCategory === 'all') {
            return mockProducts;
        }
        return mockProducts.filter(product => product.category === selectedCategory);
    }, [selectedCategory]);

    const cartCount = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    }, [cartItems]);

    return (
        <div className="bg-stone-50 min-h-screen">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-lg shadow-sm sticky top-0 z-40">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-amber-900 font-serif">Panificação Lima Rocha</h1>
                    <button onClick={() => setIsCartOpen(true)} className="relative p-2 rounded-full hover:bg-stone-100">
                        <ShoppingCartIcon className="w-7 h-7 text-stone-700" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                <div className="text-center mb-12">
                     <h2 className="text-5xl font-extrabold text-stone-800 font-serif mb-2">Nosso Cardápio</h2>
                     <p className="text-lg text-stone-600 max-w-2xl mx-auto">Feito com carinho, para momentos especiais. Explore nossas delícias!</p>
                </div>

                {/* Category Filters */}
                <div className="flex justify-center flex-wrap gap-3 mb-8">
                    <button
                        onClick={() => setSelectedCategory('all')}
                        className={`px-6 py-2 rounded-full font-semibold transition-colors ${selectedCategory === 'all' ? 'bg-amber-800 text-white' : 'bg-white text-stone-700 hover:bg-stone-100'}`}
                    >
                        Todos
                    </button>
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-2 rounded-full font-semibold transition-colors ${selectedCategory === category ? 'bg-amber-800 text-white' : 'bg-white text-stone-700 hover:bg-stone-100'}`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                    ))}
                </div>
            </main>

            {/* Cart Sidebar */}
            <CartSidebar 
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cartItems}
                products={mockProducts}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
            />
            {isCartOpen && <div onClick={() => setIsCartOpen(false)} className="fixed inset-0 bg-black/50 z-40 transition-opacity"></div>}

            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-full shadow-lg z-50 animate-bounce">
                    {toastMessage}
                </div>
            )}
        </div>
    );
}
