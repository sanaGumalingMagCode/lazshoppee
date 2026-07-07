export class Product {
    _id?: string;
    number: number = 0;
    name: string = "";
    price: number = 0;
    imageURL: string = "";
    quantity?: number;
    store?: {
        _id: string;
        name: string;
        owner: {
            _id: string;
            firstName: string;
            lastName: string;
            email: string;
        }
    };
}
