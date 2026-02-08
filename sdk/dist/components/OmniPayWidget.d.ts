import React from "react";
import "../index.css";
interface OmniPayProps {
    apiKey: string;
    productId: string;
    trigger?: React.ReactNode;
}
export declare const OmniPayWidget: React.FC<OmniPayProps>;
export {};
