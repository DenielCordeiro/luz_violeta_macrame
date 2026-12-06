import { Product } from "./product.interface";

export interface IBanner {
    _id?: string;
    altText?: string;
    link?: string;
    file?: {
        name: string;
        size: string | number;
        key: string;
        url: string;
        createdAt?: Date | string;
    };
}

export interface HomeContents {
    _id?: string;
    content1?: {
        title?: string;
        subtitle?: string;
        description?: string;
        buttonText?: string;
        image?: IBanner;
    },
    content2?: {
        title?: string;
        subtitle?: string;
        description?: string;
        buttonText?: string;
        image1?: IBanner;
        description1?: string;
        image2?: IBanner;   
        description2?: string;
        image3?: IBanner;
        description3?: string;
    },
    content3?: {
        image?: IBanner;
        title?: string;
        subtitle?: string;
        description?: string;
        buttonText?: string;
    },
    content4?: {
        title?: string;
        subtitle?: string;
        description?: string;
        buttonText?: string;
        image1?: IBanner;
        description1?: string;
        image2?: IBanner;   
        description2?: string;
        image3?: IBanner;
        description3?: string;
        image4?: IBanner;
        description4?: string;
    },
}