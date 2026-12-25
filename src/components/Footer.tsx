"use client";
import { ArrowUp } from "lucide-react";
import { usePortfolio } from "./PortfolioProvider";
export function Footer(){const {t}=usePortfolio();return <footer className="footer"><span>© {new Date().getFullYear()} Amir Saeedi · {t.footer.text}</span><a href="#home">{t.footer.top}<ArrowUp size={15}/></a></footer>}
