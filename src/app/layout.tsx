import "./globals.css";

interface props {
  children: React.ReactNode;
}
export default function RootLayout({children}: props){

  

  return (
    <html >
      <body>
        {children}
      </body>
    </html>
  );
}
