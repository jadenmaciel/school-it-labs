import React from 'react'
import { render, RenderOptions } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TooltipProvider } from '@/components/ui/tooltip'

// Create a custom render function that includes providers
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          {children}
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  )
}

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options })

// Re-export everything
export * from '@testing-library/react'

// Override render method
export { customRender as render }

// Common test helpers
export const mockFormData = {
  fullName: 'John Doe',
  email: 'john.doe@suu.edu',
  phone: '(555) 123-4567',
  major: 'Business Administration',
  year: 'Sophomore',
  interests: 'Sports, Leadership, Community Service',
  hearAbout: 'Friend',
  comments: 'Interested in learning more about the fraternity'
}

export const mockInvalidFormData = {
  fullName: '',
  email: 'invalid-email',
  phone: '123',
  major: '',
  year: '',
  interests: '',
  hearAbout: '',
  comments: ''
} 