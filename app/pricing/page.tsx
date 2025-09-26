'use client'
import { Footer } from '@/components/landing/footer'
import { Header } from '@/components/landing/header'
import { Pricing } from '@/components/landing/pricing/pricing'
import React from 'react'

type Props = {}

export default async function PricingPage() {
  return (
    <>
    <Header />
    <Pricing />
    <Footer />
    </>
  )
}
