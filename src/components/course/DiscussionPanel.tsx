import { Fragment } from "react";
import { discussionPosts } from "@/data/DiscussionPosts";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";

export type DiscussionPanelProps = Record<never, never>;

export function DiscussionPanel({}: DiscussionPanelProps) {
  return (
    <div className="discussion-content" id="community">
      <div className="post-composer">
        <Avatar initials="FA" tone="orange" />
        <div className="composer-field">
          <input
            placeholder="Ask a question or share a tip..."
            aria-label="Write a community post"
          />
          <button
            className="icon-button send-button"
            aria-label="Post to community"
          >
            <Icon name="send" size={17} />
          </button>
        </div>
      </div>
      {discussionPosts.map((post) => (
        <article
          className="community-post"
          key={`${post.name}-${post.time}`}
        >
          <Avatar initials={post.initials} tone={post.tone} />
          <div className="post-body">
            <div className="post-byline">
              <strong>{post.name}</strong>
              <span className={`role-badge ${post.role}-badge`}>
                {post.role === "teacher" ? "TEACHER" : "STUDENT"}
              </span>
              <span className="post-time">· {post.time}</span>
              <button
                className="icon-button post-more"
                aria-label="More post options"
              >
                <Icon name="more" />
              </button>
            </div>
            <p>{post.content}</p>
            {post.codeLines && (
              <div className="post-code">
                <code>
                  {post.codeLines.map((line, lineIndex) => (
                    <Fragment key={lineIndex}>
                      {line.map((segment, segmentIndex) =>
                        segment.highlight ? (
                          <span key={segmentIndex}>{segment.text}</span>
                        ) : (
                          segment.text
                        ),
                      )}
                      {lineIndex < post.codeLines!.length - 1 && <br />}
                    </Fragment>
                  ))}
                </code>
              </div>
            )}
            <div className="post-actions">
              <button>
                ♡ <span>{post.helpfulCount} helpful</span>
              </button>
              <button>Reply</button>
              <button>Save</button>
            </div>
          </div>
        </article>
      ))}
      <button className="load-more">Load more discussion</button>
    </div>
  );
}
