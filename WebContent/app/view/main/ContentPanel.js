Ext.define('iPlusERP.view.Main.ContentPanel', {
  extend: 'Ext.tab.Panel',
  xtype: 'ContentPanel',
  id: 'ContentPanel',
  layout: 'fit',
  ui: 'tabpanelCls_01',

  // 개선된 기본값
  defaults: {
    bodyPadding: '5 5 0 5',
    closable: true,
    scrollable: true,
  },

  plugins: ['contextmenu', 'tabreorderer'],

  // 탭 저장소 키
  tabStorageKey: function () {
    return gUserId + 'localTabsV1';
  },

  // 탭 관리 메소드
  saveTabs: function () {
    const tabsToSave = [];

    this.items.each(function (tab) {
      if (tab.FORM_ID && tab.FORM_ID !== 'WGW101') {
        tabsToSave.push(
          `${tab.FORM_ID}//${tab.title_ko}//${tab.MOCODE || ''}//${
            tab.MYCODE || ''
          }`,
        );
      }
    });

    window.localStorage.removeItem(this.tabStorageKey());
    window.localStorage.setItem(
      this.tabStorageKey(),
      JSON.stringify(tabsToSave),
    );
  },

  loadTabs: function () {
    const localTabsData = window.localStorage.getItem(this.tabStorageKey());
    const tabsToAdd = [];

    if (localTabsData) {
      const jsonTabs = JSON.parse(localTabsData);

      jsonTabs.forEach((tabData) => {
        try {
          const parts = tabData.split('//');
          const formId = parts[0];
          const titleKo = parts[1];
          const mocode = parts[2] || '';
          const mycode = parts[3] || '';

          // 컴포넌트 생성 가능 여부 테스트
          const testInstance = Ext.create({ xtype: formId });
          Ext.destroy(testInstance);

          tabsToAdd.push({
            xtype: formId,
            FORM_ID: formId,
            MOCODE: mocode,
            MYCODE: mycode,
            title: replaceLocale(titleKo),
            title_ko: titleKo,
            closable: true,
            listeners: {
              beforerender: function (tab) {
                try {
                  Ext.Ajax.request({
                    method: 'GET',
                    url:
                      Ext.manifest.api_url +
                      '/com/common/jvStoreFunction_GET_NEW_DATE',
                    success: function (response) {
                      var obj = response.responseText
                        ? Ext.JSON.decode(response.responseText)
                        : response.responseJson;
                      if (obj && obj.success == 'false') {
                        Ext.MessageBox.show({
                          title: TITLE_ERROR,
                          msg: obj.message,
                          icon: Ext.MessageBox.ERROR,
                          buttons: Ext.Msg.OK,
                        });
                        return;
                      }

                      gServerDate = new Date(obj.NEW_DATE);
                    },
                  });
                } catch (e) {
                  console.log(e);
                  return;
                }
              },
              close: this.onTabClose.bind(this),
            },
          });
        } catch (e) {
          console.warn(
            `Failed to create tab with ID ${tabData.split('//')[0]}: ${
              e.message
            }`,
          );
        }
      });
    }

    return tabsToAdd;
  },

  onTabClose: function (tab) {
    const localTabsData = window.localStorage.getItem(this.tabStorageKey());

    if (localTabsData) {
      const tabs = JSON.parse(localTabsData);
      const tabKey = `${tab.FORM_ID}//${tab.title_ko}//${tab.MOCODE}//${tab.MYCODE}`;
      const index = tabs.indexOf(tabKey);

      if (index !== -1) {
        tabs.splice(index, 1);
        window.localStorage.setItem(this.tabStorageKey(), JSON.stringify(tabs));
      }
    }
  },

  initHomeTab: function () {
    return {
      xtype: 'WGW101',
      id: 'WGW101',
      FORM_ID: 'WGW101',
      MOCODE: 'W0001',
      MYCODE: 'W0019',
      title: replaceLocale('종합현황'),
      title_ko: '종합현황',
      closable: false,
    };
  },

  listeners: {
    childmove: function (tabPanel, component, prevIndex, newIndex, eOpts) {
      tabPanel.saveTabs();
    },

    render: function (tabpanel) {
      Ext.suspendLayouts();

      // 홈 탭 추가
      tabpanel.add(tabpanel.initHomeTab());

      // 저장된 탭 추가
      const savedTabs = tabpanel.loadTabs();
      if (savedTabs.length > 0) {
        tabpanel.add(savedTabs);
      }

      Ext.resumeLayouts(true);

      Ext.defer(function () {
        tabpanel.setActiveTab('WGW101');
      }, 500);
    },
  },
});
