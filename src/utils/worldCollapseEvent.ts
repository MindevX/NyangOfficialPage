export type CollapsePhase =
  | "signal"
  | "unstable"
  | "critical"
  | "overload"
  | "shutdown";

export interface WorldCollapseEventState {
  dayLabel: string;
  message: string;
  phase: CollapsePhase;
  cpuLoad: number | null;
}

const eventMessages = [
  "로그에서 설명할 수 없는 작은 오차가 발견됐습니다.",
  "서버 시계가 몇 초씩 어긋나기 시작했습니다.",
  "고양이 손님 일부의 기록이 서로 뒤바뀌었습니다.",
  "재고 동기화 대기열이 평소보다 길어졌습니다.",
  "로그인 요청이 간헐적으로 다시 시도되고 있습니다.",
  "주문 처리 응답이 조금씩 늦어지고 있습니다.",
  "같은 기록이 두 번 저장되는 현상이 감지됐습니다.",
  "캐시 만료 시간이 일정하지 않습니다.",
  "일부 메뉴 데이터가 늦게 도착하고 있습니다.",
  "백업 노드 하나와의 연결이 끊겼습니다.",
  "데이터 복제 지연이 임계 구간에 진입했습니다.",
  "이벤트 스케줄러가 다음 시간을 계산하지 못했습니다.",
  "연결 수가 빠르게 늘어나고 있습니다.",
  "상태 확인 신호가 불규칙하게 돌아옵니다.",
  "처리 대기열이 한계에 접근하고 있습니다. 마지막 안전장치가 작동 중입니다.",
  "작업 스레드 대부분이 대기열을 비우는 데 사용되고 있습니다.",
  "남은 작업자가 최종 기록을 저장하고 있습니다.",
  "종료 프로토콜이 시작됩니다. 마지막 기록을 확인하세요.",
];

const eventPhases: CollapsePhase[] = [
  "signal",
  "unstable",
  "critical",
  "overload",
  "shutdown",
];

export function getWorldCollapseEventState(
  now: Date = new Date()
): WorldCollapseEventState | null {
  const dateParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  })
    .formatToParts(now)
    .reduce<Record<string, number>>((parts, part) => {
      if (part.type !== "literal") parts[part.type] = Number(part.value);
      return parts;
    }, {});

  const { month, day } = dateParts;
  let eventDayIndex: number;

  if (month === 12 && day >= 16) {
    eventDayIndex = day - 16;
  } else if (month === 1 && day <= 2) {
    eventDayIndex = 15 + day;
  } else {
    return null;
  }

  const phase: CollapsePhase =
    eventDayIndex <= 3
      ? eventPhases[0]
      : eventDayIndex <= 7
        ? eventPhases[1]
        : eventDayIndex <= 13
          ? eventPhases[2]
          : eventDayIndex <= 16
            ? eventPhases[3]
            : eventPhases[4];

  const cpuLoad =
    eventDayIndex >= 14 ? 97 + (eventDayIndex - 14) : null;

  return {
    dayLabel: `${month}월 ${day}일`,
    message: eventMessages[eventDayIndex],
    phase,
    cpuLoad,
  };
}
