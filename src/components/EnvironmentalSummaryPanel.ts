import { Panel } from './Panel';
import { t } from '@/services/i18n';
import { fetchAirQualitySites } from '@/services/air-quality';
import { fetchTemperaturePoints } from '@/services/temperature';
import { dataFreshness } from '@/services/data-freshness';
import { POWER_PLANTS, CLEAN_ENERGY_SHARE } from '@/config';
import { escapeHtml } from '@/utils/sanitize';

export type EnvironmentalSummaryMode = 'overview' | 'status' | 'wildfire' | 'coverage' | 'health';

export class EnvironmentalSummaryPanel extends Panel {
  private mode: EnvironmentalSummaryMode;
  private timer: ReturnType<typeof setInterval> | null = null;

  constructor(id: string, mode: EnvironmentalSummaryMode, title?: string) {
    super({ id, title: title ?? t(id === 'live-news' ? 'panels.liveNews' : 'panels.liveWebcams') });
    this.mode = mode;
    this.refresh();
    this.timer = setInterval(() => {
      void this.refresh();
    }, 5 * 60 * 1000);
  }

  async refresh(): Promise<void> {
    if (this.mode === 'status') {
      this.renderStatus();
      return;
    }
    if (this.mode === 'wildfire') {
      this.renderWildfire();
      return;
    }
    if (this.mode === 'coverage') {
      this.renderCoverage();
      return;
    }
    if (this.mode === 'health') {
      this.renderHealth();
      return;
    }

    this.showLoading(t('components.environmentSummary.loading'));
    try {
      const [aqSites, tempPoints] = await Promise.all([
        fetchAirQualitySites(),
        fetchTemperaturePoints(),
      ]);

      const avgPm25 = aqSites.length > 0
        ? (aqSites.reduce((sum, s) => sum + s.pm25, 0) / aqSites.length).toFixed(1)
        : t('components.environmentSummary.notAvailable');

      const temps = tempPoints.map((p) => p.temperature);
      const avgTemp = temps.length > 0
        ? (temps.reduce((sum, v) => sum + v, 0) / temps.length).toFixed(1)
        : t('components.environmentSummary.notAvailable');

      const weather = dataFreshness.getSource('weather');
      const fires = dataFreshness.getSource('firms');
      const climate = dataFreshness.getSource('climate');
      const sourceSummary = dataFreshness.getSummary();

      const coverageLabel = sourceSummary.totalSources > 0
        ? t('components.environmentSummary.sourceCoverageValue', {
            active: sourceSummary.activeSources,
            total: sourceSummary.totalSources,
          })
        : t('components.environmentSummary.limitedCoverage');

      this.setContent(`
        <div class="env-summary-panel">
          <div class="env-summary-card">
            <div class="env-summary-title">${escapeHtml(t('components.environmentSummary.airQualitySummary'))}</div>
            <div class="env-summary-value">${escapeHtml(String(avgPm25))} µg/m³</div>
            <div class="env-summary-sub">${escapeHtml(t('components.environmentSummary.sites'))}: ${aqSites.length}</div>
          </div>
          <div class="env-summary-card">
            <div class="env-summary-title">${escapeHtml(t('components.environmentSummary.temperatureSummary'))}</div>
            <div class="env-summary-value">${escapeHtml(String(avgTemp))} °C</div>
            <div class="env-summary-sub">${escapeHtml(t('components.environmentSummary.points'))}: ${tempPoints.length}</div>
          </div>
          <div class="env-summary-card">
            <div class="env-summary-title">${escapeHtml(t('components.environmentSummary.environmentalAlerts'))}</div>
            <div class="env-summary-sub">${escapeHtml(t('components.environmentSummary.weatherAlerts'))}: ${weather?.itemCount ?? 0}</div>
            <div class="env-summary-sub">${escapeHtml(t('components.environmentSummary.wildfireActivity'))}: ${fires?.itemCount ?? 0}</div>
            <div class="env-summary-sub">${escapeHtml(t('components.environmentSummary.climateAnomalies'))}: ${climate?.itemCount ?? 0}</div>
            <div class="env-summary-sub">${escapeHtml(t('components.environmentSummary.powerPlants'))}: ${POWER_PLANTS.length}</div>
            <div class="env-summary-sub">${escapeHtml(t('components.environmentSummary.cleanEnergyShare'))}: ${Math.round(CLEAN_ENERGY_SHARE.reduce((sum, item) => sum + item.cleanSharePct, 0) / Math.max(1, CLEAN_ENERGY_SHARE.length))}%</div>
            <div class="env-summary-sub">${escapeHtml(t('components.environmentSummary.sourceStatus'))}: ${escapeHtml(coverageLabel)}</div>
          </div>
        </div>
      `);
    } catch {
      this.showError(t('components.environmentSummary.failedToLoad'));
    }
  }


  private renderWildfire(): void {
    const fires = dataFreshness.getSource('firms');
    const status = this.toCommonState(fires?.status);
    const statusLabel = t(`common.${status}`);
    const count = fires?.itemCount ?? 0;

    this.setContent(`
      <div class="env-summary-panel">
        <div class="env-summary-card">
          <div class="env-summary-title">${escapeHtml(t('components.environmentSummary.wildfireActivity'))}</div>
          <div class="env-summary-value">${escapeHtml(statusLabel)}</div>
          <div class="env-summary-sub">${escapeHtml(t('components.environmentSummary.hotspots'))}: ${count}</div>
          <div class="env-summary-sub">${escapeHtml(t('components.environmentSummary.wildfireFriendlyNote'))}</div>
        </div>
      </div>
    `);
  }

  private renderCoverage(): void {
    const summary = dataFreshness.getSummary();
    const coveragePercent = summary.totalSources > 0 ? Math.round((summary.activeSources / summary.totalSources) * 100) : 0;
    const sourceStatus = summary.totalSources > 0
      ? t('components.environmentSummary.sourceCoverageValue', {
          active: summary.activeSources,
          total: summary.totalSources,
        })
      : t('components.environmentSummary.limitedCoverage');
    const coverageLabel = coveragePercent === 0
      ? t('components.environmentSummary.limitedCoverage')
      : t('components.environmentSummary.coveragePercentLabel', { percent: coveragePercent });

    this.setContent(`
      <div class="env-summary-panel">
        <div class="env-summary-row"><span>${escapeHtml(t('components.environmentSummary.sourceStatus'))}</span><strong>${escapeHtml(sourceStatus)}</strong></div>
        <div class="env-summary-row"><span>${escapeHtml(t('components.environmentSummary.dataCoverage'))}</span><strong>${escapeHtml(coverageLabel)}</strong></div>
        <div class="env-summary-row"><span>${escapeHtml(t('components.environmentSummary.errorSources'))}</span><strong>${summary.errorSources > 0 ? escapeHtml(String(summary.errorSources)) : escapeHtml(t('components.environmentSummary.noCurrentAlertSignal'))}</strong></div>
      </div>
    `);
  }

  private renderHealth(): void {
    const weather = this.toCommonState(dataFreshness.getSource('weather')?.status);
    const fires = this.toCommonState(dataFreshness.getSource('firms')?.status);
    const climate = this.toCommonState(dataFreshness.getSource('climate')?.status);

    this.setContent(`
      <div class="env-summary-panel">
        <div class="env-summary-row"><span>${escapeHtml(t('components.environmentSummary.weatherAlerts'))}</span><strong>${escapeHtml(t(`common.${weather}`))}</strong></div>
        <div class="env-summary-row"><span>${escapeHtml(t('components.environmentSummary.wildfireActivity'))}</span><strong>${escapeHtml(t(`common.${fires}`))}</strong></div>
        <div class="env-summary-row"><span>${escapeHtml(t('components.environmentSummary.climateAnomalies'))}</span><strong>${escapeHtml(t(`common.${climate}`))}</strong></div>
        <div class="env-summary-row"><span>${escapeHtml(t('components.environmentSummary.layerHealth'))}</span><strong>${escapeHtml(t('components.environmentSummary.monitoringReady'))}</strong></div>
      </div>
    `);
  }

  private renderStatus(): void {
    const status = [
      { key: t('components.environmentSummary.airQualitySummary'), value: this.toPresentationLabel(this.toCommonState(dataFreshness.getSource('weather')?.status)) },
      { key: t('components.environmentSummary.temperatureSummary'), value: this.toPresentationLabel(this.toCommonState(dataFreshness.getSource('climate')?.status)) },
      { key: t('components.environmentSummary.wildfireActivity'), value: this.toPresentationLabel(this.toCommonState(dataFreshness.getSource('firms')?.status)) },
      { key: t('components.environmentSummary.powerPlants'), value: String(POWER_PLANTS.length) },
      { key: t('components.environmentSummary.cleanEnergyShare'), value: `${Math.round(CLEAN_ENERGY_SHARE.reduce((sum, item) => sum + item.cleanSharePct, 0) / Math.max(1, CLEAN_ENERGY_SHARE.length))}%` },
      {
        key: t('components.environmentSummary.sourceStatus'),
        value: t('components.environmentSummary.sourceCoverageValue', {
          active: dataFreshness.getSummary().activeSources,
          total: dataFreshness.getSummary().totalSources,
        }),
      },
    ];

    this.setContent(`
      <div class="env-summary-panel">
        ${status.map((item) => `
          <div class="env-summary-row">
            <span>${escapeHtml(item.key)}</span>
            <strong>${escapeHtml(item.value)}</strong>
          </div>
        `).join('')}
      </div>
    `);
  }

  private toCommonState(state?: string): string {
    if (!state) return 'unavailable';
    if (state === 'fresh') return 'live';
    if (state === 'stale' || state === 'very_stale') return 'stale';
    if (state === 'error') return 'error';
    if (state === 'disabled') return 'disabled';
    return 'unavailable';
  }

  private toPresentationLabel(state: string): string {
    if (state === 'live') return t('components.environmentSummary.monitoringReady');
    if (state === 'stale') return t('components.environmentSummary.limitedCoverage');
    if (state === 'error' || state === 'unavailable') return t('components.environmentSummary.sourceTemporarilyUnavailable');
    if (state === 'disabled') return t('components.environmentSummary.demoModeActive');
    return t('components.environmentSummary.sourceTemporarilyUnavailable');
  }

  override destroy(): void {
    if (this.timer) clearInterval(this.timer);
    super.destroy();
  }
}
