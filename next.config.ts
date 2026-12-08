import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  async rewrites() {
    return [
      { source: '/w6', destination: '/w6/index.html' },
      { source: '/w7', destination: '/w7/index.html' },
      { source: '/w9', destination: '/w9/index.html' },
      { source: '/w9/', destination: '/w9/index.html' },
      { source: '/w10', destination: '/w10/index.html' },
      { source: '/w10/', destination: '/w10/index.html' },
      { source: '/w11', destination: '/w11/index.html' },
      { source: '/w11/', destination: '/w11/index.html' },
      { source: '/w12', destination: '/w12/index.html' },
      { source: '/w12/', destination: '/w12/index.html' },
      { source: '/w13', destination: '/w13/index.html' },
      { source: '/w13/', destination: '/w13/index.html' },
      { source: '/w8', destination: '/w8/index.html' },
      { source: '/w8/', destination: '/w8/index.html' },
    ];
  },
  async redirects() {
    return [
      { source: '/w13/optimization', destination: 'https://docs.google.com/forms/d/e/1FAIpQLSfczFtTm5oOGDbIZUx8coHL4dKhi0lvOm0jdPL3hB8eAetl4A/viewform', permanent: false },
      { source: '/w13/form', destination: 'https://docs.google.com/forms/d/e/1FAIpQLSeXPYdw2rTESUakH3Im4QcPLSzeawIgvndAF5bewpVkugbI7w/viewform', permanent: false },
      { source: '/w8/form1', destination: 'https://forms.gle/6eg8gjEQRn3q3SeJ8', permanent: false },
      { source: '/w8/form2', destination: 'https://forms.gle/LikszbeFHs2UTsu36', permanent: false },
    ];
  },
};

export default nextConfig;
