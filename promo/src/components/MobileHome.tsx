// React
import type { CSSProperties, ReactNode } from "react";

// Remotion
import { Img, staticFile } from "remotion";

// Utils & Configs
import {
  LATEST_CARDS,
  PAGE_H,
  PAGE_SCALE,
  PAGE_W,
  PARTS_BY_TAB,
  PLACEHOLDER,
  UI,
  canvasFontSize,
  type LabTab,
} from "../mobile-layout";
import { FONT_KAOMOJI, FONT_UI } from "../theme";

type MobileHomeProps = {
  scrollY: number;
  canvasText: string;
  canvasScale?: number;
  cursorPos: number;
  showHelper: boolean;
  helperOpen: number;
  helperBlank?: boolean;
  dragging: boolean;
  previewInsert: string | null;
  previewCursor: number;
  activeTab: LabTab;
  liftedPart: string | null;
  liftedCard: string | null;
  copied: boolean;
  copyScale: number;
  backScale?: number;
  hideLeadCardText?: boolean;
};

const BORDER = "1px solid #d4d4d4";
const TEXT = "#171717";
const MUTED = "#737373";

const TAB_ROWS = [
  [
    { id: "frame", label: "臉框" },
    { id: "ears", label: "耳朵" },
    { id: "eyes", label: "眼睛" },
    { id: "cheeks", label: "臉頰" },
    { id: "mouth", label: "嘴巴" },
    { id: "arms", label: "手勢" },
  ],
  [
    { id: "decor", label: "裝飾" },
    { id: "effect", label: "效果" },
    { id: "symbol", label: "符號" },
    { id: "object", label: "物件" },
  ],
] as const;

const textButtonStyle = (active = false): CSSProperties => ({
  height: UI.copyH,
  minWidth: 36,
  padding: "0 8px",
  border: active ? "1px solid #171717" : "1px solid #a3a3a3",
  background: active ? "#171717" : "#FFFFFF",
  color: active ? "#FFFFFF" : TEXT,
  fontFamily: FONT_UI,
  fontSize: 12,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxSizing: "border-box",
});

const iconButtonStyle = (): CSSProperties => ({
  height: UI.iconH,
  border: "1px solid #a3a3a3",
  background: "#FFFFFF",
  color: TEXT,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 18,
  boxSizing: "border-box",
});

// 畫布文字：拖曳時只把即將插入的片段標成橘色
const CanvasLine = (props: {
  text: string;
  cursorPos: number;
  previewInsert: string | null;
  previewCursor: number;
  scale: number;
  minHeight: number;
  fontSize: number;
  bordered: boolean;
  showPlaceholder?: boolean;
}) => {
  const caretPos = props.previewInsert ? props.previewCursor : props.cursorPos;
  const before = props.text.slice(0, caretPos);
  const after = props.text.slice(caretPos);

  return (
    <div
      style={{
        width: "100%",
        minHeight: props.minHeight,
        border: props.bordered ? BORDER : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "12px 10px",
        boxSizing: "border-box",
        fontFamily: FONT_KAOMOJI,
        fontSize: props.fontSize,
        lineHeight: 1.35,
        color: TEXT,
        transform: `scale(${props.scale})`,
        wordBreak: "break-all",
      }}
    >
      {props.text || props.previewInsert ? (
        <>
          {before}
          {props.previewInsert ? (
            <span style={{ color: "#ea580c" }}>{props.previewInsert}</span>
          ) : (
            <span style={{ color: "#2563eb" }}>|</span>
          )}
          {after}
        </>
      ) : props.showPlaceholder === false ? null : (
        <>
          <span style={{ color: "#2563eb" }}>|</span>
          <span style={{ color: "#a3a3a3" }}>{PLACEHOLDER}</span>
        </>
      )}
    </div>
  );
};

const IconGrid = (props: { children: ReactNode }) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: UI.gap,
    }}
  >
    {props.children}
  </div>
);

// 行動版首頁：對齊實機錄影的頁首、實驗台、輔助實驗台與最新卡片
const MobileHome = (props: MobileHomeProps) => {
  const canvasScale = props.canvasScale ?? 1;
  const parts = PARTS_BY_TAB[props.activeTab];
  const helperBlank = props.helperBlank ?? props.dragging;
  const helperTools = props.showHelper && !helperBlank;
  const previewText = props.previewInsert
    ? `${props.canvasText}${props.previewInsert}`
    : props.canvasText;
  // 主畫布字級不跟拖移狀態變，避免下方畫面被撐開又縮回
  const fontSize = canvasFontSize(props.canvasText, false);
  const helperFontSize = canvasFontSize(previewText, helperBlank);
  return (
    <div
      style={{
        width: PAGE_W,
        height: PAGE_H,
        transform: `scale(${PAGE_SCALE})`,
        transformOrigin: "top left",
        position: "relative",
        background: "#FFFFFF",
        color: TEXT,
        fontFamily: FONT_UI,
        overflow: "hidden",
      }}
    >
      <div style={{ transform: `translateY(${-props.scrollY}px)` }}>
          <div
            style={{
              height: UI.headerH,
              borderBottom: BORDER,
              padding: "12px 16px",
              boxSizing: "border-box",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div>
              <Img src={staticFile("lockup.svg")} style={{ height: 32, width: "auto" }} />
              <div style={{ marginTop: 12, fontSize: 14 }}>
                <span style={{ textDecoration: "underline" }}>圖鑑</span>
                <span style={{ marginLeft: 12, textDecoration: "underline" }}>關於</span>
              </div>
            </div>
            <div
              style={{
                ...textButtonStyle(true),
                height: 44,
                padding: "0 12px",
                fontSize: 14,
              }}
            >
              繁體中文
            </div>
          </div>

          <div style={{ padding: `${UI.mainPadY}px ${UI.mainPadX}px 32px` }}>
            <section
              style={{
                border: BORDER,
                padding: UI.labPad,
                boxSizing: "border-box",
              }}
            >
              <div style={{ height: UI.titleH, display: "flex", alignItems: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 600 }}>顏文字混搭實驗室</div>
              </div>
              <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end" }}>
                <div style={textButtonStyle(true)}>固定輔助實驗台</div>
              </div>
              <div style={{ marginTop: 8, display: "flex", justifyContent: "flex-end", gap: 8 }}>
                <div style={{ ...textButtonStyle(props.copied), transform: `scale(${props.copyScale})` }}>
                  {props.copied ? "✓ 已複製" : "複製"}
                </div>
                <div style={textButtonStyle()}>保存</div>
                <div style={textButtonStyle()}>清空</div>
              </div>
              <div style={{ marginTop: 16 }}>
                <CanvasLine
                  text={props.canvasText}
                  cursorPos={props.cursorPos}
                  previewInsert={props.dragging && !props.showHelper ? props.previewInsert : null}
                  previewCursor={props.previewCursor}
                  scale={canvasScale}
                  minHeight={UI.canvasH}
                  fontSize={fontSize}
                  bordered
                />
              </div>
              <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: UI.gap }}>
                <IconGrid>
                  {["«", "‹", "›", "»"].map((icon) => (
                    <div key={icon} style={iconButtonStyle()}>
                      {icon}
                    </div>
                  ))}
                </IconGrid>
                <IconGrid>
                  <div style={iconButtonStyle()}>⌫</div>
                  <div style={iconButtonStyle()}>↺</div>
                  <div style={{ ...iconButtonStyle(), fontSize: 12 }}>鍵盤輸入</div>
                  <div style={{ ...iconButtonStyle(), fontSize: 12 }}>貼上</div>
                </IconGrid>
              </div>
              <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: UI.gap }}>
                {TAB_ROWS.map((row) => (
                  <div key={row[0].id} style={{ display: "flex", gap: UI.gap }}>
                    {row.map((tab) => {
                      const active = props.activeTab === tab.id;

                      return (
                        <div
                          key={tab.id}
                          style={{
                            ...textButtonStyle(active),
                            height: UI.tabH,
                            minWidth: 44,
                            border: active ? "1px solid #171717" : "1px solid #d4d4d4",
                          }}
                        >
                          {tab.label}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: 12,
                  display: "grid",
                  gridTemplateColumns: "repeat(6, 44px)",
                  justifyContent: "center",
                  gap: UI.gap,
                }}
              >
                {parts.map((part) => (
                  <div
                    key={part.value}
                    style={{
                      height: UI.partH,
                      minWidth: 44,
                      border: "1px solid #d4d4d4",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_KAOMOJI,
                      fontSize: part.value.length > 2 ? 11 : 14,
                      opacity: props.liftedPart === part.value ? 0.28 : 1,
                      position: "relative",
                      boxSizing: "border-box",
                    }}
                  >
                    {part.value}
                    {part.safe ? null : (
                      <span
                        style={{
                          position: "absolute",
                          top: 4,
                          right: 4,
                          width: 6,
                          height: 6,
                          borderRadius: 99,
                          background: "#737373",
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section
              style={{
                marginTop: UI.sectionGap,
                border: BORDER,
                padding: UI.labPad,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  height: UI.titleH,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 600 }}>培養皿</div>
                <div style={{ ...textButtonStyle(), height: 44, padding: "0 12px", fontSize: 14 }}>
                  清空
                </div>
              </div>
              <div
                style={{
                  marginTop: 16,
                  border: "1px dashed #d4d4d4",
                  padding: "16px 12px",
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: "#525252",
                }}
              >
                培養皿目前是空的，點選複製顏文字卡片即可加入培養皿。
              </div>
            </section>

            <section
              style={{
                marginTop: UI.sectionGap,
                border: BORDER,
                padding: UI.labPad,
                boxSizing: "border-box",
              }}
            >
              <div style={{ height: UI.titleH, display: "flex", alignItems: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 600 }}>最新</div>
              </div>
              <div
                style={{
                  marginTop: 16,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                {LATEST_CARDS.map((card) => (
                  <div
                    key={card}
                    style={{
                      border: props.liftedCard === card ? "1px solid #171717" : BORDER,
                      opacity: props.liftedCard === card ? 0.28 : 1,
                    }}
                  >
                    <div
                      style={{
                        minHeight: 44,
                        padding: "8px 12px",
                        fontFamily: FONT_KAOMOJI,
                        fontSize: card.length > 16 ? 11 : 14,
                        letterSpacing: card === LATEST_CARDS[0] ? 0.15 : 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: card === LATEST_CARDS[0] ? "center" : "flex-start",
                        opacity: props.hideLeadCardText && card === LATEST_CARDS[0] ? 0 : 1,
                      }}
                    >
                      {card}
                    </div>
                    <div
                      style={{
                        height: 24,
                        borderTop: "1px solid #e5e5e5",
                        color: MUTED,
                        fontSize: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      相似
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {props.showHelper ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              background: "#FFFFFF",
              borderBottom: helperBlank ? "1px solid #171717" : "1px solid #d4d4d4",
              padding: helperBlank ? "8px 12px 12px" : "8px 12px 10px",
              boxSizing: "border-box",
              transform: `translateY(${(1 - props.helperOpen) * -110}%)`,
            }}
          >
            {helperTools ? (
              <>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div
                    style={{
                      ...textButtonStyle(),
                      transform: `scale(${props.backScale ?? 1})`,
                    }}
                  >
                    返回實驗室
                  </div>
                  <div style={textButtonStyle()}>關閉固定</div>
                </div>
                <div style={{ marginTop: 8, display: "flex", justifyContent: "flex-end", gap: 8 }}>
                  <div style={textButtonStyle(props.copied)}>{props.copied ? "✓ 已複製" : "複製"}</div>
                  <div style={textButtonStyle()}>保存</div>
                  <div style={textButtonStyle()}>清空</div>
                </div>
              </>
            ) : null}
            <div style={{ marginTop: helperTools ? 8 : 0 }}>
              <CanvasLine
                text={props.canvasText}
                cursorPos={props.cursorPos}
                previewInsert={props.dragging ? props.previewInsert : null}
                previewCursor={props.previewCursor}
                scale={helperBlank ? 1 : canvasScale}
                minHeight={helperBlank ? UI.helperDragCanvasH : UI.helperCanvasH}
                fontSize={helperFontSize}
                bordered={false}
                showPlaceholder={false}
              />
            </div>
            {helperTools ? (
              <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: UI.gap }}>
                <IconGrid>
                  {["«", "‹", "›", "»"].map((icon) => (
                    <div key={icon} style={iconButtonStyle()}>
                      {icon}
                    </div>
                  ))}
                </IconGrid>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: UI.gap }}>
                  <div style={iconButtonStyle()}>⌫</div>
                  <div style={iconButtonStyle()}>↺</div>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
    </div>
  );
};

export default MobileHome;
