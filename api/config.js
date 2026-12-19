export const config = { runtime: 'edge' };

export default async function handler() {
    return new Response(
        JSON.stringify({
            whatsappNumber: process.env.WHATSAPP_NUMBER || ''
        }),
        {
            headers: {
                'Content-Type': 'application/json',
                'Cache-Control': 'public, max-age=300'
            }
        }
    );
}
