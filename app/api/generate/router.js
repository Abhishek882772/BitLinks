import clientPromise from "@/lib/mongodb";

export async function POST(request) {
    try {
        const body = await request.json();
        const client = await clientPromise;
        const db = client.db("bitlinks");
        const collection = db.collection("url");

        const existing = await collection.findOne({ shorturl: body.shorturl });

        if (existing) {
            return Response.json({
                success: false,
                error: true,
                message: "Short URL already exists"
            });
        }

        await collection.insertOne({
            url: body.url,
            shorturl: body.shorturl
        });

        return Response.json({
            success: true,
            error: false,
            message: "URL generated successfully"
        });

    } catch (err) {
        return Response.json({
            success: false,
            error: true,
            message: err.message
        }, { status: 500 });
    }
}
