Ext.define('iPlusERP.view.navigation.Tree3', {
  extend: 'Ext.panel.Panel',
  xtype: 'Tree3',
  layout: { type: 'vbox', align: 'left', pack: 'center' },
  border: true,
  bodyPadding: 5,
  listeners: {
    render: function (panel) {
      const store = Ext.create('Ext.data.Store', {
        autoLoad: false,
        proxy: {
          type: 'ajax',
          url:
            Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_AuthModule',
          reader: {
            type: 'json',
            rootProperty: 'data',
          },
        },
      });

      store.load({
        params: {
          USR_ID: gUserId,
          LANG_CD: window.localStorage.getItem('lang'),
        },
        callback: function (records, op, success) {
          if (success) {
            if (records.length == 0) {
              return;
            }

            let arrayItems = [];
            let fc;
            for (var i in records) {
              let pressed = false;

              if (records[i].data.SEQ == 1) {
                if (gMocode == 'W0000') {
                  pressed = true;
                }
              } else if (records[i].data.SEQ == 5) {
                if (gMocode == 'ROOT') {
                  pressed = true;
                }
              }

              if (i == 0 || i % 3 == 0) {
                fc = Ext.create('Ext.form.FieldContainer', {
                  layout: 'hbox',
                  items: [],
                });
              }

              fc.add({
                xtype: 'groupbutton',
                itemId: records[i].data.ITEM_ID,
                text: replaceLocale(records[i].data.PNAME),
                rootText: records[i].data.PNAME,
                tooltip: records[i].data.PNAME,
                iconCls: records[i].data.ICON_CLS,
                MYCODE: records[i].data.MYCODE,
                margin: '0 5 0 0',
                width: 76,
                iconAlign: 'top',
                ui: 'btnCls_other12',
                pressed: pressed,
                listeners: {
                  click: function (btn) {
                    moduleOpen(btn);
                  },
                },
              });

              if (arrayItems.length == 0) {
                arrayItems.push(fc);
              } else {
                if (arrayItems[arrayItems.length - 1].items.length <= 3) {
                  arrayItems.push(fc);
                }
              }
            }

            panel.add(arrayItems);
          }
        },
      });
    },
  },
  bbar: {
    // ui: 'footer',
    style: 'background-color:#32404E;border:none;',
    items: [
      {
        xtype: 'button',
        iconCls: 'x-fas fa-home',
        ui: 'btnCls_other2',
        margin: '0 5 0 0',
        listeners: {
          click: function () {
            try {
              var record = {
                ID: 'HOME',
                TEXT: '홈페이지 이동',
                ID: 'HOME',
                TEXT: '홈페이지 이동',
                TEXT: '홈페이지 이동',
              };
              openLinkLog(record);
              window.open('https://isamwoo.co.kr/', '_blank');
            } catch (error) {}
          },
        },
      },
      {
        xtype: 'button',
        iconCls: 'x-fas fa-envelope',
        ui: 'btnCls_other2',
        margin: '0 5 0 0',
        listeners: {
          click: function () {
            var record = {
              ID: 'MAIL',
              TEXT: '메일 이동',
              ID: 'MAIL',
              TEXT: '메일 이동',
              TEXT: '메일 이동',
            };
            openLinkLog(record);
            window.open('https://mail.isamwoo.com/', '_blank');
          },
        },
      },
      {
        xtype: 'button',
        iconCls: 'x-fas fa-book',
        ui: 'btnCls_other2',
        margin: '0 5 0 0',
        tooltip: '매뉴얼',
        listeners: {
          click: function () {
            try {
              var record = {
                ID: 'MANUAL',
                TEXT: '매뉴얼 이동',
                ID: 'MANUAL',
                TEXT: '매뉴얼 이동',
                TEXT: '매뉴얼 이동',
              };
              openLinkLog(record);
              window.open(
                Ext.manifest.manualUrl + '?userId=' + gUserId,
                '_blank',
              );
            } catch (error) {}
          },
        },
      },
      '->',
      {
        xtype: 'button',
        text: 'SCM',
        ui: 'btnCls_other2',
        margin: '0 5 0 0',
        listeners: {
          click: function () {
            try {
              var record = {
                ID: 'SCM',
                TEXT: 'SCM 이동',
                ID: 'SCM',
                TEXT: 'SCM 이동',
                TEXT: 'SCM 이동',
              };
              openLinkLog(record);
              window.open('https://scm.isamwoo.com', '_blank');
            } catch (e) {
              console.error(e);
            }
          },
        },
      },
      // {
      //   xtype: 'button',
      //   text: 'PDM',
      //   ui: 'btnCls_other2',
      //   margin: '0 5 0 0',
      //   listeners: {
      //     click: function () {
      //       window.open('iPlusERPSAMWOO://' + gUserId + '/G0000', '_self');
      //     },
      //   },
      // },
    ],
  },
});
