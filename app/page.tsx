export const dynamic = 'force-dynamic';  
export const revalidate = 0;            

export default async function Page() {
  const res = await fetch(process.env.API_URL + '/home', { cache: 'no-store' });
  const data = await res.json().catch(() => null);
  return <div>{data ? 'OK' : 'Fallback UI'}</div>;
}