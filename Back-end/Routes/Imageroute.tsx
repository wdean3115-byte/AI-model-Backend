

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { imageUrl }: { imageUrl: string } = body;
    if (!imageUrl) {
      return new Response(
        JSON.stringify({ error: "Image URL missing" }), 
        { 
          status: 400, 
          headers: { "Content-Type": "application/json" } 
        }
      );
    }
    console.log("Received Cloudinary URL:", imageUrl);
    return new Response(
      JSON.stringify({ 
        message: "URL caught successfully!", 
        url: imageUrl 
      }), 
      { 
        status: 200, 
        headers: { "Content-Type": "application/json" } 
      }
    );

  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Server error" }), 
      { status: 500 }
    );
  }
}
