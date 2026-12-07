import type { EventBroker } from "./event";
import type { SiteEvent } from "./types";

declare global {
    interface Window {
        onYouTubeIframeAPIReady?: () => void;
    }
}

export function loadYouTubePlayer(elementId: string, broker: EventBroker<SiteEvent>): Promise<YT.Player> {
    return new Promise((resolve) => {
        // YouTube IFrame Player APIは、読み込みが終わると window.onYouTubeIframeAPIReady を呼び出す
        window.onYouTubeIframeAPIReady = () => {
            const player = new YT.Player(elementId, {
                events: {
                    onReady: () => resolve(player),
                    onStateChange: (e) => {
                        if (e.data === YT.PlayerState.ENDED) {
                            broker.publish("play_ended", null);
                        }
                    },
                },
            });
        };
        // const script = document.createElement("script");
        // script.src = "https://www.youtube.com/iframe_api";
        // document.head.append(script);
    });
}
