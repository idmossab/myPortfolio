import { useState, type ReactNode } from "react";
import { Play } from "lucide-react";
import { siFacebook, siInstagram, siTiktok, siYoutube } from "simple-icons";
import { channels, type Channel, type ChannelKind, type Platform } from "../../../../content/portfolio";
import { useI18n } from "../../../i18n";
import { onTabListKeyDown } from "../../../keyboard";
import { ToolLogo } from "../../ToolLogo";
import { aiLogos, stepTools } from "../aiTools";

const kinds: ChannelKind[] = ["music", "lessons"];
const platformIcons = { youtube: siYoutube, tiktok: siTiktok, instagram: siInstagram, facebook: siFacebook };

// AI content: a "Music / Short lessons" toggle over the channel cards and the four production steps.
export function ChannelsVisual() {
  const text = useI18n().t.aiContent;
  const [kind, setKind] = useState<ChannelKind>("music");
  return (
    <div className="channels">
      <div className="channels-head">
        <div
          className="channels-toggle"
          role="tablist"
          aria-label={text.kinds}
          onKeyDown={(event) => onTabListKeyDown(event, kinds.length, kinds.indexOf(kind), (i) => setKind(kinds[i]))}
        >
          {kinds.map((item) => (
            <button
              key={item}
              id={`channels-tab-${item}`}
              role="tab"
              aria-selected={item === kind}
              aria-controls="channels-panel"
              tabIndex={item === kind ? 0 : -1}
              onClick={() => setKind(item)}
            >
              {text[item].tab}
            </button>
          ))}
        </div>
        <p>{text[kind].line}</p>
      </div>
      <div className="channels-body" id="channels-panel" role="tabpanel" aria-labelledby={`channels-tab-${kind}`}>
        <ul className={`channel-cards is-${kind}`}>
          {channels
            .filter((channel) => channel.kind === kind)
            .map((channel) => (
              <ChannelCard key={channel.id} channel={channel} />
            ))}
        </ul>
        <ol className="steps">
          {text[kind].steps.map((step, i) => (
            <li key={step.title}>
              <span className="step-number">{i + 1}</span>
              <span className="step-tools">
                {stepTools[kind][i].map((name) => (
                  <span key={name} title={name}>
                    <ToolLogo logo={aiLogos[name]} height={aiLogos[name].wordmark ? 11 : 24} label={name} />
                  </span>
                ))}
              </span>
              <div className="step-text">
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function ChannelCard({ channel }: { channel: Channel }) {
  const text = useI18n().t.aiContent;
  return (
    <li className={`channel-card is-${channel.id}`}>
      <img src={channel.image} alt="" loading="lazy" decoding="async" />
      <div className="channel-info">
        {channel.id === "mixora" && (
          <MaybeLink url={channel.links.youtube} label={text.onPlatform(channel.name, siYoutube.title)} className="channel-play">
            <Play size={16} fill="currentColor" aria-hidden="true" />
          </MaybeLink>
        )}
        <div className="channel-name">
          <strong>{channel.name}</strong>
          <span>{text.topics[channel.id]}</span>
        </div>
        <div className="channel-links">
          {(Object.keys(channel.links) as Platform[]).map((platform) => {
            const icon = platformIcons[platform];
            return (
              <MaybeLink key={platform} url={channel.links[platform]} label={text.onPlatform(channel.name, icon.title)}>
                <ToolLogo logo={{ icon, color: "currentColor" }} height={20} />
              </MaybeLink>
            );
          })}
        </div>
      </div>
    </li>
  );
}

// A link when the URL is known, otherwise the same icon without a link.
function MaybeLink({ url, label, className, children }: { url?: string; label: string; className?: string; children: ReactNode }) {
  if (!url)
    return (
      <span className={className} role="img" aria-label={label}>
        {children}
      </span>
    );
  return (
    <a className={className} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {children}
    </a>
  );
}
