import { useSocket } from "../context/SocketContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

function VideoCard({ video, username, index }) {
    const ref = useScrollReveal();
    const videoUrl = `https://www.tiktok.com/${username}/video/${video.id}`;
    const thumbnail = video.thumbnail || null;

    return (
        <a
            ref={ref}
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="scroll-reveal gallery-card group block"
            style={{ transitionDelay: `${index * 0.08}s`, aspectRatio: "9/16", borderRadius: 0 }}
        >
            {thumbnail ? (
                <img src={thumbnail} alt={video.caption || "TikTok video"} />
            ) : (
                <div className="w-full h-full bg-[#f0f0f0] flex items-center justify-center">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                        <path d="M32 16.5C29.5 16.5 27.2 15.6 25.4 14.1V24C25.4 29.5 20.9 34 15.4 34C9.9 34 5.4 29.5 5.4 24C5.4 18.5 9.9 14 15.4 14C16 14 16.6 14.1 17.1 14.2V20.1C16.6 19.9 16 19.8 15.4 19.8C13 19.8 11.1 21.7 11.1 24C11.1 26.3 13 28.2 15.4 28.2C17.8 28.2 19.8 26.4 19.8 24V6H25.4C25.4 11.8 28.7 16.5 32 16.5Z" fill="#111111" fillOpacity="0.15" />
                    </svg>
                </div>
            )}

            <div className="gallery-card-overlay">
                <div className="flex flex-col gap-1.5 w-full">
                    {video.caption && (
                        <p className="text-white text-xs leading-snug line-clamp-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            {video.caption}
                        </p>
                    )}
                    <span className="text-[#c9a84c] text-[10px] uppercase tracking-[3px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        Watch on TikTok →
                    </span>
                </div>
            </div>

            {/* Badge */}
            <div className="absolute top-3 right-3 bg-white/80 rounded-full w-8 h-8 flex items-center justify-center shadow-sm">
                <svg width="14" height="14" viewBox="0 0 40 40" fill="none">
                    <path d="M32 16.5C29.5 16.5 27.2 15.6 25.4 14.1V24C25.4 29.5 20.9 34 15.4 34C9.9 34 5.4 29.5 5.4 24C5.4 18.5 9.9 14 15.4 14C16 14 16.6 14.1 17.1 14.2V20.1C16.6 19.9 16 19.8 15.4 19.8C13 19.8 11.1 21.7 11.1 24C11.1 26.3 13 28.2 15.4 28.2C17.8 28.2 19.8 26.4 19.8 24V6H25.4C25.4 11.8 28.7 16.5 32 16.5Z" fill="#111111" />
                </svg>
            </div>
        </a>
    );
}

export default function TikTokGallery() {
    const { shopData } = useSocket();
    const headerRef = useScrollReveal();
    const ctaRef = useScrollReveal();

    const videos = shopData?.tiktokVideos || [];
    const username = shopData?.tiktokUsername || "@thebarberpost";
    const profileUrl = shopData?.tiktokProfileUrl || `https://www.tiktok.com/${username}`;

    return (
        <section id="gallery" className="bg-white py-[clamp(60px,10vh,130px)]">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14">

                {/* Header */}
                <div
                    ref={headerRef}
                    className="scroll-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-[clamp(36px,6vw,64px)]"
                >
                    <div>
                        <span className="section-eyebrow">Fresh Cuts</span>
                        <h2 className="section-title">The Gallery</h2>
                        <span className="gold-line mt-4" />
                        <p className="section-sub mt-4 max-w-sm">
                            Our latest work — follow us on TikTok for the full feed.
                        </p>
                    </div>
                    <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost self-start sm:self-auto whitespace-nowrap text-[10px]">
                        View Full Profile →
                    </a>
                </div>

                {videos.length > 0 ? (
                    <>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                            {videos.map((v, i) => (
                                <VideoCard key={v.id} video={v} username={username} index={i} />
                            ))}
                        </div>

                        <div ref={ctaRef} className="scroll-reveal mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-[#e8e8e8] pt-10">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-[#f5f5f5] border border-[#e8e8e8] rounded-full flex items-center justify-center">
                                    <svg width="16" height="16" viewBox="0 0 40 40" fill="none">
                                        <path d="M32 16.5C29.5 16.5 27.2 15.6 25.4 14.1V24C25.4 29.5 20.9 34 15.4 34C9.9 34 5.4 29.5 5.4 24C5.4 18.5 9.9 14 15.4 14C16 14 16.6 14.1 17.1 14.2V20.1C16.6 19.9 16 19.8 15.4 19.8C13 19.8 11.1 21.7 11.1 24C11.1 26.3 13 28.2 15.4 28.2C17.8 28.2 19.8 26.4 19.8 24V6H25.4C25.4 11.8 28.7 16.5 32 16.5Z" fill="#111111" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[#111111] text-sm font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{username}</p>
                                    <p className="text-[#111111]/35 text-xs" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Follow for daily cuts</p>
                                </div>
                            </div>
                            <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="btn-gold text-[10px]">
                                Follow on TikTok
                            </a>
                        </div>
                    </>
                ) : (
                    <div className="border border-[#e8e8e8] bg-[#fafafa] py-24 flex flex-col items-center gap-4 text-center">
                        <div className="w-14 h-14 bg-white border border-[#e8e8e8] rounded-full flex items-center justify-center">
                            <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
                                <path d="M32 16.5C29.5 16.5 27.2 15.6 25.4 14.1V24C25.4 29.5 20.9 34 15.4 34C9.9 34 5.4 29.5 5.4 24C5.4 18.5 9.9 14 15.4 14C16 14 16.6 14.1 17.1 14.2V20.1C16.6 19.9 16 19.8 15.4 19.8C13 19.8 11.1 21.7 11.1 24C11.1 26.3 13 28.2 15.4 28.2C17.8 28.2 19.8 26.4 19.8 24V6H25.4C25.4 11.8 28.7 16.5 32 16.5Z" fill="#c9a84c" fillOpacity="0.5" />
                            </svg>
                        </div>
                        <p className="text-[#111111]/30 uppercase tracking-[3px] text-xs" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>No videos added yet</p>
                        <p className="text-[#111111]/20 text-xs" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Add TikTok videos in the admin panel to populate the gallery.</p>
                    </div>
                )}
            </div>
        </section>
    );
}
