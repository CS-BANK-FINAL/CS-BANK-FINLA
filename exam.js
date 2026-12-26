(function (global) {
  function shuffle(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function allocateUnitCounts(totalCount) {
    const UNITS = global.APP_DATA.UNITS;
    const raw = UNITS.map(function (u) {
      const exact = (u.weight / 100) * totalCount;
      return {
        id: u.id,
        floor: Math.floor(exact),
        rem: exact - Math.floor(exact),
      };
    });

    let assigned = raw.reduce(function (s, r) {
      return s + r.floor;
    }, 0);

    const sortedByRem = raw.slice().sort(function (a, b) {
      return b.rem - a.rem;
    });

    let idx = 0;
    while (assigned < totalCount) {
      sortedByRem[idx % sortedByRem.length].floor += 1;
      assigned += 1;
      idx += 1;
    }

    const out = {};
    for (let i = 0; i < raw.length; i++) {
      out[raw[i].id] = raw[i].floor;
    }
    return out;
  }

  function generatePredictedExam(totalCount) {
    const { UNITS, ALL_QUESTIONS } = global.APP_DATA;
    const unitCounts = allocateUnitCounts(totalCount);
    const targetPredictedTotal = Math.round(totalCount * 0.25);

    const selected = [];
    const usedIds = new Set();
    let predictedSelectedCount = 0;

    for (let uIdx = 0; uIdx < UNITS.length; uIdx++) {
      const unit = UNITS[uIdx];
      const count = unitCounts[unit.id];
      if (!count || count <= 0) continue;

      const pool = ALL_QUESTIONS.filter(function (q) {
        return q.unitId === unit.id;
      });
      const targetMcq = Math.round(count * unit.mcqRatio);
      const targetTf = count - targetMcq;

      const unitPredictedGoal = Math.min(
        Math.max(1, Math.round(count * 0.25)),
        Math.max(0, targetPredictedTotal - predictedSelectedCount)
      );

      function pickByType(type, needed, predAllowance) {
        if (needed <= 0) return [];
        const typePool = pool.filter(function (q) {
          return q.type === type && !usedIds.has(q.id);
        });
        const predictedPool = shuffle(
          typePool.filter(function (q) {
            return q.source === 'predicted';
          })
        );
        const frequentPool = shuffle(
          typePool.filter(function (q) {
            return q.source === 'frequent';
          })
        );
        const pastPool = shuffle(
          typePool.filter(function (q) {
            return q.source === 'past';
          })
        );

        const picked = [];

        const takePred = Math.min(predAllowance, predictedPool.length, needed);
        for (let i = 0; i < takePred; i++) {
          picked.push(predictedPool[i]);
          usedIds.add(predictedPool[i].id);
          predictedSelectedCount += 1;
        }

        const remainingAfterPred = needed - picked.length;
        const freqTarget = Math.min(
          frequentPool.length,
          Math.ceil(remainingAfterPred * 0.7)
        );
        for (let i = 0; i < freqTarget; i++) {
          picked.push(frequentPool[i]);
          usedIds.add(frequentPool[i].id);
        }

        const leftovers = pastPool
          .concat(frequentPool.slice(freqTarget))
          .concat(predictedPool.slice(takePred));

        for (let i = 0; i < leftovers.length; i++) {
          if (picked.length >= needed) break;
          const q = leftovers[i];
          if (!usedIds.has(q.id)) {
            picked.push(q);
            usedIds.add(q.id);
            if (q.source === 'predicted') predictedSelectedCount += 1;
          }
        }
        return picked;
      }

      const mcqPredAllowance = Math.round(unitPredictedGoal * unit.mcqRatio);
      const tfPredAllowance = Math.max(0, unitPredictedGoal - mcqPredAllowance);

      const pickedMcq = pickByType('mcq', targetMcq, mcqPredAllowance);
      const pickedTf = pickByType('tf', targetTf, tfPredAllowance);
      const unitSelected = pickedMcq.concat(pickedTf);

      if (unitSelected.length < count) {
        const remainingPool = shuffle(
          pool.filter(function (q) {
            return !usedIds.has(q.id);
          })
        );
        for (let i = 0; i < remainingPool.length; i++) {
          if (unitSelected.length >= count) break;
          const q = remainingPool[i];
          unitSelected.push(q);
          usedIds.add(q.id);
          if (q.source === 'predicted') predictedSelectedCount += 1;
        }
      }

      for (let i = 0; i < unitSelected.length; i++) {
        selected.push(unitSelected[i]);
      }
    }

    return shuffle(selected).slice(0, totalCount);
  }

  function generateMindMapQuiz(unitIds, maxQuestions) {
    const limit = maxQuestions || 15;
    const ALL_QUESTIONS = global.APP_DATA.ALL_QUESTIONS;
    const unitSet = new Set(unitIds);
    const pool = ALL_QUESTIONS.filter(function (q) {
      return unitSet.has(q.unitId);
    });

    const frequent = shuffle(
      pool.filter(function (q) {
        return q.source === 'frequent';
      })
    );
    const predicted = shuffle(
      pool.filter(function (q) {
        return q.source === 'predicted';
      })
    );
    const past = shuffle(
      pool.filter(function (q) {
        return q.source === 'past';
      })
    );

    const prioritized = frequent
      .slice(0, 7)
      .concat(predicted.slice(0, 4))
      .concat(past)
      .concat(frequent.slice(7))
      .concat(predicted.slice(4));

    const unique = [];
    const seen = new Set();
    for (let i = 0; i < prioritized.length; i++) {
      const q = prioritized[i];
      if (!seen.has(q.id)) {
        seen.add(q.id);
        unique.push(q);
      }
      if (unique.length >= limit) break;
    }
    return shuffle(unique);
  }

  global.APP_EXAM = {
    generatePredictedExam,
    generateMindMapQuiz,
  };
})(window);
