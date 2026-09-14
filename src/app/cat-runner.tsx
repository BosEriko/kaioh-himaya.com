"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./cat-runner.module.css";

type Status = "ready" | "running" | "paused" | "over";
type Obstacle = { x: number; width: number; height: number };

function CatIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M9 17V7l9 7h4l9-7v10c3 3 4 6 3 10-1 6-7 8-14 8S7 33 6 27c-1-4 0-7 3-10Z" fill="#fffaf0" />
      <path d="m11 11 4 4h-4zm18 0-4 4h4z" fill="#d7ad28" />
      <path d="M13 23h2m10 0h2m-9 4 2 2 2-2" stroke="#171918" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Game({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const actionRef = useRef<() => void>(() => {});
  const pauseRef = useRef<() => void>(() => {});
  const [status, setStatus] = useState<Status>("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current!;
    const canvas = canvasRef.current!;
    const context = canvas.getContext("2d");
    dialog.showModal();
    canvas.parentElement?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!context) return () => { document.body.style.overflow = previousOverflow; };

    let mode: Status = "ready";
    let width = 640;
    const height = 240;
    const ground = 192;
    let y = 0;
    let velocity = 0;
    let distance = 0;
    let points = 0;
    let record = 0;
    let spawnIn = 1.4;
    let obstacles: Obstacle[] = [];
    let lastTime = 0;
    let frame = 0;

    function changeStatus(next: Status) {
      mode = next;
      setStatus(next);
    }

    function draw() {
      const ctx = context!;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#9b988f";
      for (let i = 0; i < 8; i++) {
        const x = ((i * 113 - distance * 0.12) % (width + 40) + width + 40) % (width + 40);
        ctx.fillRect(x, 30 + (i % 3) * 26, 2, 2);
      }
      ctx.fillStyle = "#d7ad28";
      ctx.beginPath();
      ctx.arc(width - 60, 42, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#171918";
      ctx.beginPath();
      ctx.arc(width - 55, 38, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#92761d";
      ctx.fillRect(0, ground, width, 2);
      for (let i = 0; i < width / 38 + 1; i++) {
        ctx.fillRect(i * 38 - (distance % 38), ground + 12 + (i % 2) * 8, 9, 2);
      }
      for (const obstacle of obstacles) {
        ctx.fillStyle = "#d7ad28";
        ctx.fillRect(obstacle.x, ground - obstacle.height, obstacle.width, obstacle.height);
        ctx.fillStyle = "#171918";
        ctx.fillRect(obstacle.x + 5, ground - obstacle.height + 5, obstacle.width - 10, 3);
        ctx.fillRect(obstacle.x + obstacle.width / 2 - 1, ground - obstacle.height + 12, 2, obstacle.height - 17);
      }
      const catX = 48;
      const catY = ground - 38 - y;
      const stride = mode === "running" && y === 0 ? Math.floor(distance / 25) % 2 * 5 : 0;
      ctx.fillStyle = "#fffaf0";
      ctx.fillRect(catX + 5, catY + 14, 31, 18);
      ctx.fillRect(catX + 24, catY + 4, 22, 23);
      ctx.fillRect(catX + 24, catY - 3, 7, 10);
      ctx.fillRect(catX + 39, catY - 3, 7, 10);
      ctx.fillRect(catX + 7 + stride, catY + 30, 6, 8);
      ctx.fillRect(catX + 28 - stride, catY + 30, 6, 8);
      ctx.fillRect(catX, catY + 10, 7, 13);
      ctx.fillRect(catX - 4, catY + 4, 6, 9);
      ctx.fillStyle = "#d7ad28";
      ctx.fillRect(catX + 26, catY, 3, 6);
      ctx.fillRect(catX + 41, catY, 3, 6);
      ctx.fillRect(catX + 28, catY + 25, 15, 3);
      ctx.fillStyle = "#171918";
      ctx.fillRect(catX + 33, catY + 12, 3, 4);
      ctx.fillRect(catX + 43, catY + 18, 3, 3);
    }

    function resize() {
      width = canvas.getBoundingClientRect().width;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * ratio);
      canvas.height = height * ratio;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    }

    actionRef.current = () => {
      if (mode === "paused") {
        lastTime = 0;
        changeStatus("running");
        return;
      }
      if (mode === "ready" || mode === "over") {
        y = 0;
        velocity = 0;
        distance = 0;
        points = 0;
        spawnIn = 1.4;
        obstacles = [];
        setScore(0);
        changeStatus("running");
      }
      if (y === 0) velocity = 590;
    };

    pauseRef.current = () => {
      if (mode === "running") changeStatus("paused");
      else if (mode === "paused") actionRef.current();
    };

    function onVisibilityChange() {
      if (document.hidden && mode === "running") changeStatus("paused");
    }

    function tick(time: number) {
      const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.032) : 0;
      lastTime = time;
      if (mode === "running") {
        const speed = Math.min(240 + distance / 180, 380);
        distance += speed * delta;
        velocity -= 1700 * delta;
        y = Math.max(0, y + velocity * delta);
        if (y === 0) velocity = 0;
        spawnIn -= delta;
        if (spawnIn <= 0) {
          obstacles.push({ x: width + 20, width: 22 + Math.random() * 12, height: 28 + Math.random() * 16 });
          spawnIn = 1.15 + Math.random() * 0.7;
        }
        obstacles = obstacles.filter((obstacle) => obstacle.x + obstacle.width > 0);
        for (const obstacle of obstacles) {
          obstacle.x -= speed * delta;
          if (obstacle.x < 90 && obstacle.x + obstacle.width > 57 && y < obstacle.height - 5) {
            changeStatus("over");
            record = Math.max(record, points);
            setBest(record);
            break;
          }
        }
        const nextPoints = Math.floor(distance / 24);
        if (mode === "running" && nextPoints !== points) {
          points = nextPoints;
          setScore(points);
        }
      }
      draw();
      frame = requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", onVisibilityChange);
    resize();
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.body.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);

  const actionLabel = status === "ready" ? "Start running" : status === "over" ? "Try again" : status === "paused" ? "Resume" : "Jump";
  const closeGame = () => {
    dialogRef.current?.close();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="cat-runner-title"
      aria-describedby="cat-runner-help"
      onCancel={(event) => { event.preventDefault(); closeGame(); }}
      onKeyDown={(event) => {
        if ((event.code === "Space" || event.code === "ArrowUp") && !(event.target as HTMLElement).closest("[data-game-control]")) {
          event.preventDefault();
          if (!event.repeat) actionRef.current();
        }
      }}
    >
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>A LITTLE MIDNIGHT ADVENTURE</p>
          <h2 id="cat-runner-title">Cat after dark</h2>
        </div>
        <button type="button" className={styles.close} aria-label="Close game" data-game-control onClick={closeGame}>×</button>
      </div>
      <div className={styles.scoreboard}>
        <span>SCORE <strong>{String(score).padStart(4, "0")}</strong></span>
        <span>BEST <strong>{String(best).padStart(4, "0")}</strong></span>
      </div>
      <button type="button" className={styles.field} aria-label={status === "running" ? "Jump over the obstacles" : actionLabel} onClick={() => actionRef.current()}>
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        {status !== "running" && (
          <span className={styles.message}>
            <strong>{status === "ready" ? "Nine lives. One little adventure." : status === "over" ? "A little cat-astrophe." : "Taking a catnap."}</strong>
            <span>{status === "over" ? `You scored ${score}. Tap to try again.` : status === "paused" ? "Tap to keep going." : "Tap to run. Jump over the crates."}</span>
          </span>
        )}
      </button>
      <div className={styles.controls}>
        <p id="cat-runner-help">Tap to jump <span>or press Space / ↑</span></p>
        <div className={styles.buttons}>
          {(status === "running" || status === "paused") && (
            <button type="button" className={styles.pause} data-game-control onClick={() => pauseRef.current()}>{status === "paused" ? "Resume" : "Pause"}</button>
          )}
          <button type="button" className={styles.action} onClick={() => actionRef.current()}>{actionLabel} <span aria-hidden="true">↑</span></button>
        </div>
      </div>
      <span className={styles.srOnly} role="status">{status === "over" ? `Game over. Your score is ${score}.` : status === "paused" ? "Game paused." : status === "running" ? "Game started." : "Ready to play."}</span>
    </dialog>
  );
}

export default function CatRunner() {
  const [open, setOpen] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button ref={launcherRef} type="button" className={styles.launcher} aria-label="Play the white cat runner game" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <CatIcon />
      </button>
      {open && <Game onClose={() => { setOpen(false); launcherRef.current?.focus(); }} />}
    </>
  );
}
