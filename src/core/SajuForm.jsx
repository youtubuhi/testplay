import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { lunarToSolar } from 'manseryeok';
import { calculateYinYang } from './saju.js';

/**
 * 🔒 시스템 영역
 * 사주 기반 테스트 공통 입력 화면
 */

export default function SajuForm({ onComplete, onBack }) {
  const [gender, setGender] = useState('');
  const [isLunar, setIsLunar] = useState(false);
  const [isLeapMonth, setIsLeapMonth] = useState(false);

  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');

  const [hour, setHour] = useState('');
  const [minute, setMinute] = useState('0');
  const [unknownTime, setUnknownTime] = useState(false);

  const [error, setError] = useState('');

  const today = new Date(
    Date.now() + 9 * 60 * 60 * 1000
  ).toISOString().slice(0, 10);

  const currentYear = Number(today.slice(0, 4));

  function changeCalendar(lunar) {
    setIsLunar(lunar);
    setIsLeapMonth(false);
    setDay('');
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!gender) {
      setError('성별을 선택해 주세요.');
      return;
    }

    if (!year || !month || !day) {
      setError('생년월일을 입력해 주세요.');
      return;
    }

    if (!unknownTime && hour === '') {
      setError('태어난 시간을 선택해 주세요.');
      return;
    }

    try {
      const birth = {
        year: Number(year),
        month: Number(month),
        day: Number(day),
      };

      const solar = isLunar
        ? lunarToSolar(
            birth.year,
            birth.month,
            birth.day,
            isLeapMonth
          )
        : birth;

      const birthDate = [
        solar.year,
        String(solar.month).padStart(2, '0'),
        String(solar.day).padStart(2, '0'),
      ].join('-');

      if (birthDate > today) {
        setError('미래 날짜는 입력할 수 없어요.');
        return;
      }

      const result = calculateYinYang({
        gender,
        ...birth,
        hour: Number(hour),
        minute: Number(minute),
        isLunar,
        isLeapMonth,
        unknownTime,
      });

      onComplete(result);

    } catch (err) {
      console.error('음양 계산 오류:', err);

      setError(
        '계산할 수 없는 날짜입니다. 생년월일과 윤달 여부를 다시 확인해 주세요.'
      );
    }
  }

  return (
    <section className="panel saju-panel">

      <h1>당신은 언제 태어났나요?</h1>

      <p className="saju-intro">
        태어날 때부터 정해진 나의 음양 기운
      </p>

      <form className="saju-form" onSubmit={handleSubmit}>

        {/* 성별 선택 */}
        <div className="saju-field">
          <strong>성별</strong>

          <div className="saju-toggle">
            <button
              type="button"
              aria-pressed={gender === 'female'}
              onClick={() => setGender('female')}
            >
              여성
            </button>

            <button
              type="button"
              aria-pressed={gender === 'male'}
              onClick={() => setGender('male')}
            >
              남성
            </button>
          </div>
        </div>

        {/* 생년월일 */}
        <div className="saju-field">
          <strong>생년월일</strong>

          <div className="saju-toggle">
            <button
              type="button"
              aria-pressed={!isLunar}
              onClick={() => changeCalendar(false)}
            >
              양력
            </button>

            <button
              type="button"
              aria-pressed={isLunar}
              onClick={() => changeCalendar(true)}
            >
              음력
            </button>
          </div>

          <div className="saju-date">

            <select
              aria-label="출생 연도"
              value={year}
              onChange={e => setYear(e.target.value)}
              required
            >
              <option value="">출생 연도</option>

              {Array.from(
                { length: currentYear - 1900 + 1 },
                (_, i) => currentYear - i
              ).map(y => (
                <option key={y} value={y}>
                  {y}년
                </option>
              ))}
            </select>

            <select
              aria-label="출생 월"
              value={month}
              onChange={e => setMonth(e.target.value)}
              required
            >
              <option value="">월</option>

              {Array.from({ length: 12 }, (_, i) => i + 1)
                .map(m => (
                  <option key={m} value={m}>
                    {m}월
                  </option>
                ))}
            </select>

            <select
              aria-label="출생 일"
              value={day}
              onChange={e => setDay(e.target.value)}
              required
            >
              <option value="">일</option>

              {Array.from(
                { length: isLunar ? 30 : 31 },
                (_, i) => i + 1
              ).map(d => (
                <option key={d} value={d}>
                  {d}일
                </option>
              ))}
            </select>

          </div>

          {isLunar && (
            <label className="saju-check">
              <input
                type="checkbox"
                checked={isLeapMonth}
                onChange={e =>
                  setIsLeapMonth(e.target.checked)
                }
              />
              윤달에 태어났어요
            </label>
          )}
        </div>

        {/* 태어난 시간 */}
        <div className="saju-field">
          <strong>태어난 시간</strong>

          <div className="saju-time">
            <select
              aria-label="출생 시간"
              value={hour}
              disabled={unknownTime}
              required={!unknownTime}
              onChange={e => setHour(e.target.value)}
            >
              <option value="">시</option>

              {Array.from({ length: 24 }, (_, i) => i)
                .map(h => (
                  <option key={h} value={h}>
                    {String(h).padStart(2, '0')}시
                  </option>
                ))}
            </select>

            <select
              aria-label="출생 분"
              value={minute}
              disabled={unknownTime}
              onChange={e => setMinute(e.target.value)}
            >
              {Array.from({ length: 60 }, (_, i) => i)
                .map(m => (
                  <option key={m} value={m}>
                    {String(m).padStart(2, '0')}분
                  </option>
                ))}
            </select>
          </div>

          <label className="saju-check">
            <input
              type="checkbox"
              checked={unknownTime}
              onChange={e =>
                setUnknownTime(e.target.checked)
              }
            />
            태어난 시간을 몰라요
          </label>
        </div>

        {error && (
          <p className="saju-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="primary-btn">
          나의 음양 기운 확인하기
          <ArrowRight size={19} />
        </button>

        <p className="saju-notice">
          한국 출생 시간 기준으로 계산합니다.
          입력한 개인정보는 저장되지 않습니다.
          재미로 즐기는 콘텐츠입니다.
        </p>

        <button
          type="button"
          className="ghost-btn prev"
          onClick={onBack}
        >
          <ArrowLeft size={16} />
          이전으로
        </button>

      </form>
    </section>
  );
}
