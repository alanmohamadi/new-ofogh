export const fa = (n: number) => n.toLocaleString("fa-IR");

export const getFinalPrice = (price: number, discount?: number) =>
    discount ? Math.round(price * (1 - discount / 100)) : price;