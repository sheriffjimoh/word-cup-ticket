'use client'
import { HeroPage } from "@/components/Hero";
import { Package } from "@/lib/types";
import React, { useState} from "react";
import { PackagesPage }  from "@/components/Packages";
import { CheckoutPage } from "@/components/Checkout";

export  function Main() {
  const [currentPage, setCurrentPage] = useState<'hero' | 'packages' | 'checkout'>('hero');
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as 'hero' | 'packages' | 'checkout');
  };

  const handleSelectPackage = (pkg: Package) => {
    setSelectedPackage(pkg);
  };

  return (
    <div className="w-full h-full">
      {currentPage === 'hero' && (
        <HeroPage onNavigate={handleNavigate} />
      )}
      {currentPage === 'packages' && (
        <PackagesPage 
          onNavigate={handleNavigate} 
          onSelectPackage={handleSelectPackage}
        />
      )}
      {currentPage === 'checkout' && (
        <CheckoutPage 
          onNavigate={handleNavigate} 
          selectedPackage={selectedPackage}
        />
      )}
    </div>
  );
}