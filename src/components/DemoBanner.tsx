import { Box, ExternalLink } from 'lucide-react'

const DemoBanner = () => {
  return (
    <div className="bg-slate-900 text-white py-2 px-4 text-center text-sm relative z-50">
      <div className="container mx-auto flex items-center justify-center gap-2">
        <Box className="w-4 h-4 text-red-400" />
        <span>This is a demo website by <strong>CrateWeb</strong> — Melbourne's Digital Agency for Small Businesses</span>
        <a 
          href="mailto:hello@crateweb.com.au" 
          className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 underline ml-2"
        >
          Get in touch <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  )
}

export default DemoBanner