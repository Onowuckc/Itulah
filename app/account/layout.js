export const metadata = {
  title: 'Customer Portal',
  description: 'Private customer account portal for Itulah Nigeria Limited.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: 'https://www.itulahng.com/account',
  },
};

export default function AccountLayout({ children }) {
  return children;
}
