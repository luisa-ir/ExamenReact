import { create } from 'zustand';

export const useCarritoStore = create((set) => ({
productos: [],

agregarProducto: (producto) =>
    set((state) => {
    const existente = state.productos.find((item) => item.id === producto.id);

    if (existente) {
        return {
        productos: state.productos.map((item) =>
            item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        ),
        };
    }

    return {
        productos: [...state.productos, { ...producto, cantidad: 1 }],
    };
    }),

sumarCantidad: (id) =>
    set((state) => ({
    productos: state.productos.map((item) =>
        item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
    ),
    })),

restarCantidad: (id) =>
    set((state) => ({
    productos: state.productos
        .map((item) =>
        item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item
        )
        .filter((item) => item.cantidad > 0),
    })),

eliminarProducto: (id) =>
    set((state) => ({
    productos: state.productos.filter((item) => item.id !== id),
    })),

vaciarCarrito: () => set({ productos: [] }),
}));
