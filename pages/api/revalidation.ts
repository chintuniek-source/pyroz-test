import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';

async function handler(request: any) {
    if (request.method !== 'POST') {
        return NextResponse.next();
    } else {
        const requestHeaders = new Headers(request.headers);
        const secret = requestHeaders.get('x-vercel-reval-key');

        if (secret !== process.env.CONTENTFUL_REVALIDATE_SECRET) {
            return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
        }

        revalidateTag('blog');

        return NextResponse.json({ revalidated: true, now: Date.now() });
    }
}

export default handler;
