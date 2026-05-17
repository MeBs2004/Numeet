import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AuthLayout } from '@/layouts/AuthLayout'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { LandingPage } from '@/pages/LandingPage'
import { LoginPage } from '@/pages/auth/LoginPage'
import { SignupPage } from '@/pages/auth/SignupPage'
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { AppointmentsPage } from '@/pages/dashboard/AppointmentsPage'
import { EventTypesPage } from '@/pages/dashboard/EventTypesPage'
import { AvailabilityPage } from '@/pages/dashboard/AvailabilityPage'
import { IntegrationsPage } from '@/pages/dashboard/IntegrationsPage'
import { AnalyticsPage } from '@/pages/dashboard/AnalyticsPage'
import { SettingsPage } from '@/pages/dashboard/SettingsPage'
import { BookingPage } from '@/pages/BookingPage'
import { BookingSuccessPage } from '@/pages/BookingSuccessPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PageTransition } from '@/components/PageTransition'

export function AppRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <LandingPage />
            </PageTransition>
          }
        />
        <Route element={<AuthLayout />}>
          <Route
            path="/login"
            element={
              <PageTransition>
                <LoginPage />
              </PageTransition>
            }
          />
          <Route
            path="/signup"
            element={
              <PageTransition>
                <SignupPage />
              </PageTransition>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <PageTransition>
                <ForgotPasswordPage />
              </PageTransition>
            }
          />
        </Route>
        <Route element={<DashboardLayout />}>
          <Route
            path="/dashboard"
            element={
              <PageTransition>
                <DashboardPage />
              </PageTransition>
            }
          />
          <Route
            path="/dashboard/appointments"
            element={
              <PageTransition>
                <AppointmentsPage />
              </PageTransition>
            }
          />
          <Route
            path="/dashboard/events"
            element={
              <PageTransition>
                <EventTypesPage />
              </PageTransition>
            }
          />
          <Route
            path="/dashboard/availability"
            element={
              <PageTransition>
                <AvailabilityPage />
              </PageTransition>
            }
          />
          <Route
            path="/dashboard/integrations"
            element={
              <PageTransition>
                <IntegrationsPage />
              </PageTransition>
            }
          />
          <Route
            path="/dashboard/analytics"
            element={
              <PageTransition>
                <AnalyticsPage />
              </PageTransition>
            }
          />
          <Route
            path="/dashboard/settings"
            element={
              <PageTransition>
                <SettingsPage />
              </PageTransition>
            }
          />
        </Route>
        <Route
          path="/book"
          element={
            <PageTransition>
              <BookingPage />
            </PageTransition>
          }
        />
        <Route
          path="/book/success"
          element={
            <PageTransition>
              <BookingSuccessPage />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFoundPage />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}
