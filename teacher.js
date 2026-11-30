window.TeacherModule = (function () {
  function render(hostEl, ctx) {
    const tPerms = ctx.settings.teacherPerms || {};

    if (tPerms.canAccessTeacherPortal === false) {
      hostEl.innerHTML = `<div class="panel"><div class="msg-error">دخول المدرس متوقف بقرار المدير.</div></div>`;
      return;
    }

    const canRecord = tPerms.canRecordGrades !== false;
    const canView = tPerms.canViewGrades !== false;

    hostEl.innerHTML = `
      <div class="panel">
        <h2>صفحة المدرس — ${ctx.session.name}</h2>
        <p class="muted">الصلاحيات الممنوحة من المدير: ${canRecord ? "رصد وتعديل الدرجات" : "عرض فقط"} • ${canView ? "عرض النتائج" : "العرض مقيد"}</p>
      </div>

      ${
        canRecord
          ? `
      <div class="panel">
        <h3>رصد وتعديل درجات الطلاب</h3>
        <div class="grid-3">
          <div>
            <label for="trStudentName">الاسم الرباعي للطالب</label>
            <input id="trStudentName" type="text" />
          </div>
          <div>
            <label for="trSection">الشعبة</label>
            <select id="trSection" class="select full-select">
              <option value="شعبة 1">شعبة 1</option>
              <option value="شعبة 2">شعبة 2</option>
              <option value="شعبة 3">شعبة 3</option>
            </select>
          </div>
          <div>
            <label for="trChapter">الفصل / الاختبار</label>
            <input id="trChapter" type="text" placeholder="مثال: الفصل الأول" />
          </div>
        </div>
        <label for="trPct">الدرجة (%)</label>
        <input id="trPct" type="number" min="0" max="100" />
        <button id="trSaveScoreBtn" class="btn btn-primary full" type="button">رصد وحفظ الدرجة</button>
        <div id="trFeedback" class="msg-ok hidden"></div>
      </div>`
          : `<div class="panel"><div class="msg-error">صلاحية رصد الدرجات غير مفعلة للمدرس حالياً.</div></div>`
      }

      <div class="panel">
        <h3>سجل درجات الطلاب</h3>
        <div id="trTableWrap" class="table-wrap"></div>
      </div>
    `;

    if (canRecord) {
      document.getElementById("trSaveScoreBtn").onclick = async () => {
        const studentName = document.getElementById("trStudentName").value.trim();
        const sectionName = document.getElementById("trSection").value;
        const chapterTitle = document.getElementById("trChapter").value.trim() || "رصد مدرس";
        const pct = Math.max(0, Math.min(100, Number(document.getElementById("trPct").value)));
        if (!studentName || Number.isNaN(pct)) return;

        await ctx.recordResult({
          studentName,
          uniId: "",
          sectionName,
          quizKey: `manual_tr_${Date.now()}`,
          chapterId: 0,
          chapterTitle,
          pct,
          rating: ctx.rateScore(pct),
          hasCert:
            (ctx.settings.studentPerms && ctx.settings.studentPerms.canViewCertificates !== false) &&
            pct >= Number(ctx.settings.certPct ?? 90)
        });

        const fb = document.getElementById("trFeedback");
        fb.textContent = "تم رصد الدرجة";
        fb.classList.remove("hidden");
        render(hostEl, ctx);
      };
    }

    const wrap = document.getElementById("trTableWrap");
    if (!canView) {
      wrap.innerHTML = `<div class="msg-error">عرض سجل الدرجات غير متاح حالياً.</div>`;
      return;
    }

    wrap.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>الاسم الرباعي</th>
            <th>الشعبة</th>
            <th>المادة / الفصل</th>
            <th>الدرجة</th>
            <th>التقدير</th>
          </tr>
        </thead>
        <tbody>
          ${
            ctx.results.length
              ? ctx.results
                  .map(
                    (r) => `
                <tr>
                  <td>${r.studentName}</td>
                  <td>${r.sectionName || ""}</td>
                  <td>${r.chapterTitle}</td>
                  <td>${r.pct}%</td>
                  <td>${r.rating}</td>
                </tr>
              `
                  )
                  .join("")
              : `<tr><td colspan="5">لا توجد درجات</td></tr>`
          }
        </tbody>
      </table>
    `;
  }

  return { render };
})();
