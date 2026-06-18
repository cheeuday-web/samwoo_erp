Ext.define('iPlusERP.ux.replaceLocale', {
  statics: {
    // 캐시된 locale 데이터
    localeCache: new Map(),

    // 등록되지 않은 텍스트 임시 저장소
    pendingTexts: new Set(),

    // 임시 캐시 (중복 로그 방지용)
    tempCache: new Map(),

    // 로딩 상태 관리
    isLoading: false,
    loadPromise: null,

    // 저장 대기열 관리
    saveQueue: [],
    isSaving: false,
    saveTimer: null,

    // 기본 언어 설정
    defaultLang: 'en_US',
    fallbackLang: 'ko_KR',

    // 설정
    config: {
      autoSave: true,
      saveDelay: 2000,
      batchSize: 50,
      saveEndpoint: '/com/CO/WCO400/jvWCO403_01_IUD',
    },

    /**
     * 텍스트 정규화 함수 - 모든 HTML 태그 완전 제거
     */
    normalizeText(text) {
      if (!text || typeof text !== 'string') {
        return text;
      }

      let normalized = text;

      // 모든 HTML 태그 제거 (대소문자 구분 없이)
      normalized = normalized.replace(/<\/?[^>]+(>|$)/gi, '');

      // HTML 엔티티 디코드
      const entityMap = {
        '&nbsp;': ' ',
        '&lt;': '<',
        '&gt;': '>',
        '&amp;': '&',
        '&quot;': '"',
        '&#39;': "'",
        '&apos;': "'",
      };

      for (const [entity, char] of Object.entries(entityMap)) {
        normalized = normalized.replace(new RegExp(entity, 'gi'), char);
      }

      // 특수 기호 제거 (Required 표시 등)
      normalized = normalized.replace(/^\*+|[\*]+$/g, '');

      // 연속된 공백, 탭, 줄바꿈을 하나의 공백으로 변환
      normalized = normalized.replace(/[\s\n\r\t]+/g, ' ');

      // 앞뒤 공백 제거
      normalized = normalized.trim();

      return normalized;
    },

    /**
     * 한글 텍스트 감지 함수
     */
    isKoreanText(text) {
      if (!text || typeof text !== 'string') return false;

      const cleanText = this.normalizeText(text);
      if (!cleanText || cleanText.length === 0) return false;

      // 한글 유니코드 범위: ㄱ-ㅎ, ㅏ-ㅣ, 가-힣
      const koreanRegex = /[ㄱ-ㅎㅏ-ㅣ가-힣]/;

      // 한글이 포함되어 있고, 전체 텍스트 중 한글 비율이 일정 이상이어야 함
      if (!koreanRegex.test(cleanText)) return false;

      // 한글 문자의 개수가 전체의 30% 이상이어야 함
      const koreanChars = cleanText.match(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g);
      const koreanRatio = koreanChars
        ? koreanChars.length / cleanText.length
        : 0;

      return koreanRatio >= 0.3; // 30% 이상 한글이어야 함
    },

    /**
     * locale 데이터 로드 및 캐싱
     */
    async loadLocaleData() {
      if (this.localeCache.size > 0) {
        return Promise.resolve();
      }

      if (this.isLoading) {
        return this.loadPromise;
      }

      this.isLoading = true;
      this.loadPromise = new Promise((resolve, reject) => {
        Ext.Ajax.request({
          url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO403_01_LIST',
          method: 'GET',
          params: {
            SYS_ID: 'TEST',
            LANG_CD: '',
            SEARCH_FIELD: '',
          },
          success: (response) => {
            try {
              const obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;

              if (obj && obj.data) {
                obj.data.forEach((record) => {
                  if (record.ko_KR) {
                    this.localeCache.set(record.ko_KR, record);

                    // 정규화된 텍스트로도 저장
                    const normalized = this.normalizeText(record.ko_KR);
                    if (normalized && normalized !== record.ko_KR) {
                      this.localeCache.set(normalized, record);
                    }
                  }

                  if (record.KO) {
                    this.localeCache.set(record.KO, record);

                    const normalized = this.normalizeText(record.KO);
                    if (normalized && normalized !== record.KO) {
                      this.localeCache.set(normalized, record);
                    }
                  }
                });
              }

              this.isLoading = false;
              resolve();
            } catch (error) {
              this.isLoading = false;
              reject(error);
            }
          },
          failure: (response) => {
            this.isLoading = false;
            reject(new Error('Failed to load locale data'));
          },
        });
      });

      return this.loadPromise;
    },

    /**
     * 등록되지 않은 한글 텍스트를 서버에 저장
     */
    async saveUnregisteredText(koreanText) {
      if (!koreanText || this.pendingTexts.has(koreanText)) {
        return;
      }

      this.pendingTexts.add(koreanText);

      const saveData = {
        SYS_ID: 'TEST',
        KO: koreanText,
      };

      try {
        const response = await new Promise((resolve, reject) => {
          Ext.Ajax.request({
            url: Ext.manifest.api_url + this.config.saveEndpoint,
            method: 'POST',
            params: {
              data: Ext.JSON.encode(saveData),
            },
            success: resolve,
            failure: reject,
          });
        });

        const result = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;

        if (result && result.success) {
          const cacheRecord = {
            ...saveData,
            ko_KR: koreanText,
            [this.defaultLang]: '',
          };

          this.localeCache.set(koreanText, cacheRecord);
          this.pendingTexts.delete(koreanText);
        } else {
          this.pendingTexts.delete(koreanText);
        }
      } catch (error) {
        this.pendingTexts.delete(koreanText);
      }
    },

    /**
     * 배치 저장
     */
    async saveBatchUnregisteredTexts(koreanTexts) {
      if (!koreanTexts || koreanTexts.length === 0) {
        return;
      }

      const saveDataList = koreanTexts
        .filter((text) => !this.pendingTexts.has(text))
        .map((koreanText) => {
          this.pendingTexts.add(koreanText);
          return {
            SYS_ID: 'TEST',
            KO: koreanText,
          };
        });

      if (saveDataList.length === 0) {
        return;
      }

      try {
        const response = await new Promise((resolve, reject) => {
          Ext.Ajax.request({
            url: Ext.manifest.api_url + this.config.saveEndpoint,
            method: 'POST',
            params: {
              data: Ext.JSON.encode(saveDataList),
            },
            success: resolve,
            failure: reject,
          });
        });

        const result = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;

        if (result && result.success == 'true') {
          saveDataList.forEach((data) => {
            const cacheRecord = {
              ...data,
              ko_KR: data.KO,
              [this.defaultLang]: '',
            };
            this.localeCache.set(data.KO, cacheRecord);
            this.pendingTexts.delete(data.KO);
          });
        } else {
          saveDataList.forEach((data) => {
            this.pendingTexts.delete(data.KO);
          });
        }
      } catch (error) {
        saveDataList.forEach((data) => {
          this.pendingTexts.delete(data.KO);
        });
      }
    },

    /**
     * 지연된 저장 (디바운싱)
     */
    scheduleDelayedSave(koreanText) {
      if (!this.config.autoSave) {
        return;
      }

      const normalizedText = this.normalizeText(koreanText);

      if (!this.isKoreanText(normalizedText)) {
        return;
      }

      // 이미 캐시에 있는지 확인
      if (
        this.localeCache.has(koreanText) ||
        this.localeCache.has(normalizedText)
      ) {
        return;
      }

      // 임시 캐시도 확인
      if (this.tempCache.has(koreanText)) {
        return;
      }

      this.saveQueue.push(normalizedText);

      if (this.saveTimer) {
        clearTimeout(this.saveTimer);
      }

      this.saveTimer = setTimeout(() => {
        this.processSaveQueue();
      }, this.config.saveDelay);
    },

    /**
     * 저장 대기열 처리
     */
    async processSaveQueue() {
      if (this.isSaving || this.saveQueue.length === 0) {
        return;
      }

      this.isSaving = true;

      try {
        const uniqueTexts = [...new Set(this.saveQueue)].filter(
          (text) => !this.localeCache.has(text)
        );

        this.saveQueue = [];

        if (uniqueTexts.length === 0) {
          return;
        }

        for (let i = 0; i < uniqueTexts.length; i += this.config.batchSize) {
          const batch = uniqueTexts.slice(i, i + this.config.batchSize);
          await this.saveBatchUnregisteredTexts(batch);
        }
      } catch (error) {
        // 에러 로그는 필요시 추가
      } finally {
        this.isSaving = false;
      }
    },

    /**
     * 통합된 replaceLocale 함수 - 모든 케이스 처리
     */
    replaceLocaleSync(localeText) {
      if (!localeText) {
        return localeText;
      }

      const userLang = this.getUserLanguage();
      const hasHtml = /<[^>]*>/.test(localeText);
      const normalizedText = this.normalizeText(localeText);

      // 1. 캐시에서 검색 (우선순위: 원본 → 정규화된 텍스트)
      let localeRecord = this.localeCache.get(localeText);

      if (!localeRecord && normalizedText !== localeText) {
        localeRecord = this.localeCache.get(normalizedText);
      }

      if (localeRecord) {
        const translation =
          localeRecord[userLang] ||
          localeRecord[this.defaultLang] ||
          localeRecord.ko_KR ||
          localeRecord.KO;

        // 번역이 있으면 번역 반환
        if (
          translation &&
          translation !== localeText &&
          translation !== normalizedText
        ) {
          return translation;
        }

        // 번역이 없으면 원본 반환
        return localeText;
      }

      // 2. 캐시에 없으면 스토어에서 검색
      const storeResult = this.searchInStore(
        localeText,
        normalizedText,
        hasHtml,
        userLang
      );
      if (storeResult !== null) {
        return storeResult;
      }

      // 3. 등록되지 않은 한글 텍스트 처리
      this.handleUnregisteredText(localeText, normalizedText, hasHtml);

      // 4. 번역이 없으면 원본 그대로 반환
      return localeText;
    },

    /**
     * 스토어에서 검색하는 함수
     */
    searchInStore(localeText, normalizedText, hasHtml, userLang) {
      let findStore = Ext.getStore('localeStore');

      // 스토어가 없으면 생성 및 데이터 로드
      if (!findStore) {
        findStore = this.createAndLoadStore();
      }

      // 스토어에서 검색 (우선순위: 원본 → 정규화된 텍스트)
      let findRecord = findStore.findRecord(
        'ko_KR',
        localeText,
        0,
        false,
        false,
        true
      );

      if (!findRecord && normalizedText !== localeText) {
        findRecord = findStore.findRecord(
          'ko_KR',
          normalizedText,
          0,
          false,
          false,
          true
        );
      }

      if (findRecord) {
        const recordData = findRecord.getData();

        // 캐시에 저장
        this.localeCache.set(localeText, recordData);
        if (normalizedText !== localeText) {
          this.localeCache.set(normalizedText, recordData);
        }

        const translation =
          findRecord.get(userLang) || findRecord.get(this.defaultLang);

        // 번역이 있으면 번역 반환, 없으면 원본 반환
        if (
          translation &&
          translation !== localeText &&
          translation !== normalizedText
        ) {
          return translation;
        }

        return localeText;
      }

      return null; // 스토어에서도 찾지 못함
    },

    /**
     * 스토어 생성 및 데이터 로드
     */
    createAndLoadStore() {
      const findStore = Ext.create('Ext.data.Store', {
        storeId: 'localeStore',
        proxy: {
          type: 'ajax',
          url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO403_01_LIST',
          reader: {
            type: 'json',
            rootProperty: 'data',
          },
        },
      });

      Ext.Ajax.request({
        url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO403_01_LIST',
        method: 'GET',
        async: false,
        params: {
          SYS_ID: 'TEST',
          LANG_CD: '',
          SEARCH_FIELD: '',
        },
        success: (response) => {
          const obj = response.responseText
            ? Ext.JSON.decode(response.responseText)
            : response.responseJson;

          if (obj && obj.data) {
            findStore.add(obj.data);

            // 캐시에도 저장
            obj.data.forEach((record) => {
              if (record.ko_KR) {
                this.localeCache.set(record.ko_KR, record);

                const normalized = this.normalizeText(record.ko_KR);
                if (normalized && normalized !== record.ko_KR) {
                  this.localeCache.set(normalized, record);
                }
              }
              if (record.KO) {
                this.localeCache.set(record.KO, record);

                const normalized = this.normalizeText(record.KO);
                if (normalized && normalized !== record.KO) {
                  this.localeCache.set(normalized, record);
                }
              }
            });
          }
        },
      });

      return findStore;
    },

    /**
     * 등록되지 않은 텍스트 처리
     */
    handleUnregisteredText(localeText, normalizedText, hasHtml) {
      if (!this.isKoreanText(localeText)) {
        return;
      }

      const textToSave = hasHtml ? normalizedText : localeText;

      if (textToSave && textToSave.length > 0) {
        // 중복 로그 방지
        if (
          !this.tempCache.has(localeText) &&
          !this.tempCache.has(textToSave)
        ) {
          console.log(`등록되지 않은 한글 텍스트 발견: ${localeText}`);
          if (hasHtml && normalizedText !== localeText) {
            console.log(`정규화된 텍스트로 저장될 예정: ${normalizedText}`);
          }

          this.scheduleDelayedSave(textToSave);

          // 임시 캐시에 저장 (중복 로그 방지)
          this.tempCache.set(localeText, textToSave);
          if (hasHtml && normalizedText !== localeText) {
            this.tempCache.set(normalizedText, textToSave);
          }
        }
      }
    },

    /**
     * 비동기 버전
     */
    async replaceLocale(localeText) {
      if (!localeText) {
        return localeText;
      }

      // locale 데이터 로드
      await this.loadLocaleData();

      // 동기 버전과 동일한 로직 사용
      return this.replaceLocaleSync(localeText);
    },

    /**
     * 사용자 언어 설정 가져오기
     */
    getUserLanguage() {
      if (!this._cachedUserLang) {
        this._cachedUserLang =
          window.localStorage.getItem('lang') || this.defaultLang;
      }
      return this._cachedUserLang;
    },

    /**
     * 언어 설정 변경
     */
    setUserLanguage(lang) {
      window.localStorage.setItem('lang', lang);
      this._cachedUserLang = lang;
    },

    /**
     * 캐시 초기화
     */
    clearCache() {
      this.localeCache.clear();
      this.pendingTexts.clear();
      this.saveQueue = [];
      this._cachedUserLang = null;
      this.isLoading = false;
      this.loadPromise = null;

      if (this.tempCache) {
        this.tempCache.clear();
      }

      if (this.saveTimer) {
        clearTimeout(this.saveTimer);
        this.saveTimer = null;
      }
    },

    /**
     * 설정 변경
     */
    setConfig(newConfig) {
      Object.assign(this.config, newConfig);
    },

    /**
     * 현재 상태 확인
     */
    getSaveStatus() {
      return {
        pendingTexts: Array.from(this.pendingTexts),
        saveQueueLength: this.saveQueue.length,
        isSaving: this.isSaving,
        cacheSize: this.localeCache.size,
        tempCacheSize: this.tempCache ? this.tempCache.size : 0,
      };
    },
  },
});

// 전역 함수 - 통합된 함수 사용
function replaceLocale(localeText) {
  return iPlusERP.ux.replaceLocale.replaceLocaleSync(localeText);
}

async function replaceLocaleAsync(localeText) {
  return await iPlusERP.ux.replaceLocale.replaceLocale(localeText);
}

// 유틸리티 함수들
function clearLocaleCache() {
  iPlusERP.ux.replaceLocale.clearCache();
}

function getLocaleSaveStatus() {
  return iPlusERP.ux.replaceLocale.getSaveStatus();
}

function setLocaleConfig(config) {
  iPlusERP.ux.replaceLocale.setConfig(config);
}
