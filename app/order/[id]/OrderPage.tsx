'use client'

import React, { useEffect, useState } from 'react'
import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  ClipboardCopy,
  CheckCircle2,
  CreditCard,
  Car,
  Navigation,
  Users,
  Baby,
  Briefcase,
  Star,
} from 'lucide-react'
import axiosInstance from '@/lib/axios/axiosInstance'

// Helpers
const formatDate = (date?: string | Date | null) => {
  if (!date) return ''
  try {
    const d = new Date(date)
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return String(date || '')
  }
}

const formatTime = (time?: string | null) => {
  if (!time) return ''
  try {
    const [hours, minutes] = time.split(':').map(Number)
    const period = hours >= 12 ? 'PM' : 'AM'
    const twelveHour = hours % 12 || 12
    return `${twelveHour}:${minutes.toString().padStart(2, '0')} ${period}`
  } catch {
    return String(time || '')
  }
}

interface OrderPageProps {
  reservationNumber: string
}

export default function OrderPage({ reservationNumber }: OrderPageProps) {
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!reservationNumber) return

    const fetchOrder = async () => {
      try {
        const result = await axiosInstance.post('/get-booking', { reservationNumber })
        if (result.data.booking) {
          setOrder(result.data.booking)
        }
      } catch (err) {
        console.error('Fetch error:', err)
      } finally {
        setLoading(false)
      }
    }
console.log(fetchOrder,"fetchOrder")
    fetchOrder()
  }, [reservationNumber])

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (e) {
      console.error(e)
    }
  }

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600 font-medium">
        Loading your booking...
      </div>
    )

  if (!order)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 font-semibold">
        Booking not found
      </div>
    )

  return (
    <div className="min-h-screen p-6 container mx-auto pt-34">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm rounded-xl p-6 mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Booking Confirmed</h1>
          <p className="text-gray-600">Your ride is ready to go</p>
        </div>
        <div className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-600 mb-1">Booking ID</p>
            <p className="font-mono font-bold text-gray-900 truncate">
              {order.reservation_number || order.id}
            </p>
          </div>
          <button
            onClick={() => copyToClipboard(order.reservation_number || order.id)}
            className="p-2 hover:bg-white rounded-lg transition-all duration-200"
            title="Copy ID"
          >
            {copied ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <ClipboardCopy className="w-5 h-5 text-gray-600" />}
          </button>
        </div>
      </header>

      <main className="lg:flex lg:gap-8">
        <div className="flex-1 space-y-6">
          {/* Vehicle & Price */}
          <div className="grid grid-cols-2 gap-4">
            <StatCard 
              label="Vehicle" 
              value={
                <div className="flex items-center gap-2">
                  <span>{order.selected_vehicle_name || 'N/A'}</span>
                  {order.selected_vehicle_passengers && (
                    <span className="text-sm text-gray-600 flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {order.selected_vehicle_passengers}
                    </span>
                  )}
                </div>
              } 
              icon={<Car />} 
            />
            <StatCard label="Price" value={`C$${order.selected_vehicle_price}`} icon={<CreditCard />} />
          </div>

          {/* Journey Details */}
          <Section title="Journey Details" icon={<Navigation />}>
            <RouteStop type="pickup" location={order.pickup_location} date={order.trip_date} time={order.trip_time} />
            {order.dropoff_location && <RouteStop type="dropoff" location={order.dropoff_location} />}
            {order.duration && (
              <div className="text-sm text-gray-700 mt-2">Duration: {order.duration} hours</div>
            )}
          </Section>

          {/* Contact Info */}
          <Section title="Contact Information" icon={<User />}>
            <DetailItem icon={<User />} label="Full Name" value={order.full_name} />
            <DetailItem icon={<Mail />} label="Email" value={order.email} />
            <DetailItem icon={<Phone />} label="Phone" value={order.phone_number || 'N/A'} />
          </Section>

          {/* Notes */}
          {order.notes && (
            <Section title="Notes" icon={<Star />}>
              <p className="text-gray-700">{order.notes}</p>
            </Section>
          )}
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-80 space-y-6 mt-6 lg:mt-0">
          {/* Payment & Booking Status */}
          <Section title="Payment & Status" icon={<CreditCard />}>
            <PaymentItem label="Payment Status" value={order.payment_status || 'pending'} />
            <PaymentItem label="Booking Status" value={order.booking_confirmed || 'pending'} />
            <PaymentItem label="Booking Date" value={formatDate(order.created_at)} />
            <PaymentItem label="Trip Date" value={formatDate(order.trip_date)} />
            <PaymentItem label="Trip Time" value={formatTime(order.trip_time)} />
          </Section>
          {/* Special Requirements */}
          {(order.infant_seats > 0 || order.child_seats > 0 || order.booster_seats > 0) && (
            <Section title="Special Requirements" icon={<Baby />}>
              {order.infant_seats > 0 && <div>Infant Seats: {order.infant_seats}</div>}
              {order.child_seats > 0 && <div>Child Seats: {order.child_seats}</div>}
              {order.booster_seats > 0 && <div>Booster Seats: {order.booster_seats}</div>}
            </Section>
          )}
        </div>
      </main>
    </div>
  )
}

// Helper components
const StatCard = ({ label, value, icon }: any) => (
  <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 flex items-center gap-4">
    {icon && <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center">{icon}</div>}
    <div className="flex-1">
      <p className="text-sm text-gray-600">{label}</p>
      <div className="text-lg font-bold text-gray-900">{value}</div>
    </div>
  </div>
)

const Section = ({ title, icon, children }: any) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 w-full lg:w-auto my-2">
    <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-200">
      <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg text-white">{icon}</div>
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>
    </div>
    {children}
  </div>
)

const RouteStop = ({ type, location, date, time }: any) => (
  <div className="flex gap-4 mb-2">
    <div className="flex flex-col items-center">
      <div className={`w-10 h-10 rounded-full ${type === 'pickup' ? 'bg-emerald-500' : 'bg-red-500'} flex items-center justify-center text-white`}>
        <MapPin className="w-5 h-5" />
      </div>
      {type === 'pickup' && <div className="w-0.5 flex-1 bg-gray-300 mt-2"></div>}
    </div>
    <div className="flex-1">
      <p className="font-semibold text-gray-900">{type === 'pickup' ? 'Pick-Up' : 'Drop-Off'}</p>
      {date && time && <p className="text-sm text-gray-500">{formatDate(date)} at {formatTime(time)}</p>}
      <p className="text-sm text-gray-700 break-words">{location}</p>
    </div>
  </div>
)

const DetailItem = ({ icon, label, value }: any) => (
  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50">
    <div className="text-gray-400 w-5 h-5 flex-shrink-0 mt-0.5">{icon}</div>
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-medium text-gray-900 break-all">{value || 'N/A'}</p>
    </div>
  </div>
)

const PaymentItem = ({ label, value }: any) => (
  <div className="flex justify-between text-sm py-1">
    <span className="text-gray-600">{label}</span>
    <span className="font-medium text-gray-900">{value}</span>
  </div>
)
