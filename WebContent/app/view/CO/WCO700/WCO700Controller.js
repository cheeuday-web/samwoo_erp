Ext.define('iPlusERP.view.CO.WCO700.WCO700Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WCO700',

  rRecord: false,
  rRecord3: false,
  rSelect: 0,

  init: function () {
    this.control({
      WCO700: {},
      'WCO700 #grid_01': {
        select: 'onSelect',
      },
      'WCO700 #grid_02': {
        itemcontextmenu: 'onItemcontextmenu',
        cellclick: 'onCellClick_File',
      },
      'WCO700 #grid_03': {
        itemcontextmenu: 'onItemcontextmenu2',
        cellclick: 'onCellClick_File3',
      },
      'WCO700 toolbar textfield': {
        specialkey: this.onKeyPress,
      },
      'WCO700 button': {
        click: this.onBtn_Click,
      },
    });
  },

  /*버튼활성화기능*/
  onBoxReady_ToolBar: function (toolbar) {
    var me = this;

    var store = Ext.create('Ext.data.Store', {
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/common/jvStoreFunction_Get_CommonToolbar_Auth',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });

    store.load({
      params: {
        USERID: gUserId,
        MODULE_ID: me.getViewModel().get('MODULE_ID')
          ? me.getViewModel().get('MODULE_ID')
          : '',
        FORM_ID: me.getViewModel().get('FORM_ID')
          ? me.getViewModel().get('FORM_ID')
          : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          // 신규 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK01_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK01') == '1'
          ) {
            me.getView().down('#onNew').setHidden(false);
          }

          // 조회 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK02_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK02') == '1'
          ) {
            me.getView().down('#onView').setHidden(false);
            me.onView();
          }

          // 저장 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK03_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK03') == '1'
          ) {
            me.getView().down('#onReg').setHidden(false);
          }

          // 삭제 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK04_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK04') == '1'
          ) {
          }

          // 인쇄 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK05_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK05') == '1'
          ) {
          }

          // 엑셀 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK06_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK06') == '1'
          ) {
          }
        }
      },
    });
  },

  /*우클릭메뉴 기능*/
  onItemcontextmenu: function (view, record, item, index, e, eOpts) {
    var me = this;

    if (view.ownerGrid.disableSelection) {
      return;
    }
    e.stopEvent();

    let menu = Ext.create('Ext.menu.Menu', {
      items: [
        {
          text: replaceLocale('파일신규등록'),
          iconCls: 'fas fa-file-import',
          handler: function (menu) {
            const win = Ext.create('iPlusERP.view.CO.WCO700.WCO700WindowFile');
            win.setTitle(replaceLocale('파일신규등록'));
            win.down('#fieldsetDocu').setTitle('신규등록');
            win.getController().pRecord = me.rRecord;
            win.getController().cRecord = record;
            win.getController().rAction = 'I';
            win.show();
            win.getController().onView();
            win.on('close', function () {
              me.onView_01();
            });
          },
        },
        {
          text: replaceLocale('파일버전갱신'),
          iconCls: 'fas fa-sync-alt',
          handler: function (menu) {
            const win = Ext.create('iPlusERP.view.CO.WCO700.WCO700WindowFile');
            win.setTitle(replaceLocale('파일버전갱신'));
            win.down('#fieldsetDocu').setTitle('버전갱신');
            win.getController().pRecord = me.rRecord;
            win.getController().cRecord = record;
            win.getController().rAction = 'U1';
            win.show();
            win.getController().onView();
            win.on('close', function () {
              me.onView_01();
            });
          },
          disabled: record.get('DOCU_NAME') == '' ? true : false,
        },
        {
          text: replaceLocale('파일수정'),
          iconCls: 'far fa-edit',
          handler: function (menu) {
            const win = Ext.create('iPlusERP.view.CO.WCO700.WCO700WindowFile');
            win.setTitle(replaceLocale('파일수정'));
            win.down('#fieldsetDocu').setTitle('파일수정');
            win.getController().pRecord = me.rRecord;
            win.getController().cRecord = record;
            win.getController().rAction = 'U2';
            win.show();
            win.getController().onView();
            win.on('close', function () {
              me.onView_01();
            });
          },
          disabled: record.get('DOCU_NAME') == '' ? true : false,
        },
        {
          xtype: 'menuseparator',
        },
        {
          text: replaceLocale('파일삭제'),
          iconCls: 'fas fa-trash-alt',
          handler: function (menu) {
            me.onFileDelete(me.rRecord, record, '01');
          },
          disabled: record.get('DOCU_NAME') == '' ? true : false,
        },
        {
          xtype: 'menuseparator',
        },
        {
          text: replaceLocale('등록이력보기'),
          iconCls: 'fas fa-list',
          handler: function (menu) {
            me.onFileHistory(me.rRecord, record, false);
          },
        },
      ],
    });

    menu.showAt(e.getXY());
  },

  onItemcontextmenu2: function (view, record, item, index, e, eOpts) {
    var me = this;

    e.stopEvent();

    let menu = Ext.create('Ext.menu.Menu', {
      items: [
        {
          text: replaceLocale('문서신규등록'),
          iconCls: 'fas fa-file-import',
          disabled: record.get('FOLDER_CODE_TCO403I') === '' ? true : false,
          handler: function (menu) {
            const win = Ext.create('iPlusERP.view.CO.WCO700.WCO700WindowDocu');
            win.setTitle(replaceLocale('문서신규등록'));
            win.down('#fieldsetDocu').setTitle('신규등록');
            win.getController().pRecord = me.rRecord;
            win.getController().cRecord = record;
            win.getController().rAction = 'I';
            win.show();
            win.getController().onView();
            win.on('close', function () {
              me.onView_02();
            });
          },
        },
        {
          text: replaceLocale('문서버전갱신'),
          iconCls: 'fas fa-sync-alt',
          disabled: !record.get('DOCU_CODE') ? true : false,
          handler: function (menu) {
            const win = Ext.create('iPlusERP.view.CO.WCO700.WCO700WindowDocu');
            win.setTitle(replaceLocale('문서버전갱신'));
            win.down('#fieldsetDocu').setTitle('버전갱신');
            win.getController().pRecord = me.rRecord;
            win.getController().cRecord = record;
            win.getController().rAction = 'U1';
            win.show();
            win.getController().onView();
            win.on('close', function () {
              me.onView_02();
            });
          },
        },
        {
          text: replaceLocale('문서다운로드'),
          iconCls: 'fas fa-file-download',
          disabled:
            record.get('DOCU_NAME') === '파일없이 등록'
              ? true
              : !record.get('DOCU_CODE')
                ? true
                : false,
          handler: function (menu) {
            if (record.get('DOCU_NAME') === '파일없이 등록') {
              return;
            }

            var url =
              Ext.manifest.api_url +
              '/com/etc/jvFileDownload5?FileCode=' +
              record.get('FILE_CODE') +
              '&FileName=' +
              encodeURIComponent(record.get('DOCU_NAME')) +
              '&FileExt=' +
              record.get('FILE_EXT') +
              '&GubunCode=02';

            me.onTCO403H_02_IUD(
              record.get('CHILD_CODE'),
              record.get('FILE_CODE'),
              url,
            ); // 열람이력
          },
        },
        {
          text: replaceLocale('문서수정'),
          iconCls: 'far fa-edit',
          disabled: !record.get('DOCU_CODE') ? true : false,
          handler: function (menu) {
            const win = Ext.create('iPlusERP.view.CO.WCO700.WCO700WindowDocu');
            win.setTitle(replaceLocale('문서수정'));
            win.down('#fieldsetDocu').setTitle('문서수정');
            win.getController().pRecord = me.rRecord;
            win.getController().cRecord = record;
            win.getController().rAction = 'U2';
            win.show();
            win.getController().onView();
            win.on('close', function () {
              me.onView_02();
            });
          },
        },
        {
          xtype: 'menuseparator',
        },
        {
          text: replaceLocale('문서삭제'),
          iconCls: 'fas fa-trash-alt',
          handler: function (menu) {
            me.onFileDelete(me.rRecord, record, '02');
          },
          disabled: record.get('DOCU_NAME') == '' ? true : false,
        },
        {
          xtype: 'menuseparator',
        },
        {
          text: replaceLocale('등록이력보기'),
          iconCls: 'fas fa-list',
          handler: function (menu) {
            me.onFileHistory(me.rRecord, record, true);
          },
        },
      ],
    });

    menu.showAt(e.getXY());
  },

  /*파일삭제*/
  onFileDelete: function (pRecord, cRecord, viewGbn) {
    var me = this;

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('선택하신 파일을 삭제하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      fn: function (btn) {
        if (btn === 'yes') {
          const arrayItems = [
            {
              CHILD_CODE: cRecord.get('CHILD_CODE'),
              FILE_CODE: cRecord.get('FILE_CODE'),
              OPMAN_CODE: gUserId,
            },
          ];

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url +
              '/com/CO/WCO700/jvWCO700_POPUP_FILE_DELETE',
            method: 'POST',
            params: {
              data: Ext.util.JSON.encode(arrayItems),
            },
            success: function (response) {
              showToast(
                replaceLocale('알림'),
                replaceLocale('삭제 하였습니다.'),
              );

              if (viewGbn === '01') {
                me.onView_01();
              } else if (viewGbn === '02') {
                me.onView_02();
              }
            },
            failure: function () {
              Ext.Msg.alert(
                replaceLocale('알림'),
                replaceLocale(
                  '파일삭제 중 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                ),
              );
            },
          });
        }
      },
    });
  },
  /*등록이력보기*/
  onFileHistory: function (pRecord, cRecord, pHidden) {
    var me = this;

    var win = Ext.create('Ext.window.Window', {
      title: replaceLocale('파일갱신이력'),
      width: '40%',
      height: '70%',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      bodyPadding: 5,
      items: [
        {
          xtype: 'fieldset',
          title: replaceLocale('기본정보'),
          collapsible: true,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'fieldcontainer',
              flex: 1,
              fieldLabel: 'Label',
              hideLabel: true,
              layout: 'hbox',
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'tfParentsCode',
                  fieldLabel: replaceLocale('품목코드'),
                  readOnly: true,
                  allowBlank: false,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  itemId: 'tfParentsMaterialFlag',
                  fieldLabel: replaceLocale('품목계정'),
                  readOnly: true,
                  allowBlank: false,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              fieldLabel: 'Label',
              hideLabel: true,
              layout: 'hbox',
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'tfParentsName',
                  fieldLabel: replaceLocale('품목명'),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  itemId: 'tfParentsSpec',
                  fieldLabel: replaceLocale('규격'),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
              ],
            },
          ],
        },
        {
          xtype: 'fieldset',
          title: replaceLocale('구성품정보'),
          collapsible: true,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          hidden: pHidden,
          items: [
            {
              xtype: 'fieldcontainer',
              flex: 1,
              fieldLabel: 'Label',
              hideLabel: true,
              layout: 'hbox',
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'CHILD_CODE',
                  itemId: 'tfChildCode',
                  fieldLabel: replaceLocale('품목코드'),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  itemId: 'tfChildMaterialFlag',
                  fieldLabel: replaceLocale('품목계정'),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              fieldLabel: 'Label',
              hideLabel: true,
              layout: 'hbox',
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'tfChildName',
                  fieldLabel: replaceLocale('품목명'),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  itemId: 'tfChildSpec',
                  fieldLabel: replaceLocale('규격'),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
              ],
            },
          ],
        },
        {
          xtype: 'fieldset',
          title: replaceLocale('관리폴더'),
          collapsible: true,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          hidden: !pHidden,
          items: [
            {
              xtype: 'fieldcontainer',
              layout: 'hbox',
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'tfFolderName',
                  fieldLabel: replaceLocale('관리폴더'),
                  flex: 1,
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  name: 'FOLDER_CODE',
                  hidden: true,
                },
              ],
            },
          ],
        },
        {
          xtype: 'gridpanel',
          title: replaceLocale('파일버전 갱신이력'),
          forceFit: true,
          flex: 1,
          store: Ext.create('Ext.data.Store', {
            autoLoad: true,
            fields: [
              {
                name: 'OPTIME',
                type: 'date',
                dateReadFormat: 'YmdHi',
                dateWriteFormat: 'YmdHi',
              },
            ],
            proxy: {
              type: 'ajax',
              extraParams: {
                MATERIAL_CODE: cRecord.get('CHILD_CODE'),
                DOCU_CODE: cRecord.get('DOCU_CODE'),
              },
              url:
                Ext.manifest.api_url +
                '/com/CO/WCO700/jvWCO700_POPUP_HISTORY_LIST',
              reader: {
                type: 'json',
                rootProperty: 'data',
              },
            },
          }),
          columns: [
            {
              xtype: 'rownumberer',
              text: 'No',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'DOCU_CODE',
              text: replaceLocale('문서코드'),
              width: 120,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'DOCU_VERSION',
              text: replaceLocale('Ver'),
              width: 40,
              align: 'center',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'DOCU_NAME',
              text: replaceLocale('파일명'),
              width: 200,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'DOCU_GBN_NAME',
              text: replaceLocale('용도'),
              align: 'center',
              width: 80,
            },

            {
              xtype: 'gridcolumn',
              dataIndex: 'BASE_NAME',
              text: replaceLocale('등록자'),
              align: 'center',
              width: 80,
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'OPTIME',
              text: replaceLocale('등록일시'),
              width: 120,
              format: 'Y/m/d H:i',
            },
          ],
        },
      ],
      buttons: [
        '->',
        {
          xtype: 'button',
          text: replaceLocale('닫기'),
          ui: 'btnCls_other5',
          listeners: {
            click: function () {
              win.close();
            },
          },
        },
      ],
    });

    /*구성품*/
    win.down('#tfChildCode').setValue(cRecord.get('CHILD_CODE'));
    win
      .down('#tfChildMaterialFlag')
      .setValue(cRecord.get('MATERIAL_FLAG_NAME'));
    win.down('#tfChildName').setValue(cRecord.get('MATERIAL_NAME'));
    win.down('#tfChildSpec').setValue(cRecord.get('MATERIAL_SPEC'));

    /*기본정보*/
    win.down('#tfParentsCode').setValue(pRecord.get('MATERIAL_CODE'));
    win.down('#tfParentsMaterialFlag').setValue(pRecord.get('ACDFNM'));
    win.down('#tfParentsName').setValue(pRecord.get('MATERIAL_NAME'));
    win.down('#tfParentsSpec').setValue(pRecord.get('MATERIAL_SPEC'));

    win.down('#tfFolderName').setValue(cRecord.get('FOLDER_NAME'));

    win.show();
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      me.onView();
    }
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    store.load({
      params: {
        ITEM_CODE: me.getView().down('#SearchItemCode').getValue(),
        MATERIAL_NAME: me.getView().down('#serchMaterialName').getValue(),
        MATERIAL_SPEC: me.getView().down('#serchMaterialSpec').getValue(),
        MATERIAL_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '', // 품목계정
        PLANT_CODE: me.getView().down('#cbo_PLANT').getValue()
          ? me.getView().down('#cbo_PLANT').getValue().toString()
          : '', // 사업장
        BOM_FLAG: me.getView().down('#cbo_BomFlag').getValue(), // Bom 등록
        ADD_FLAG: me.getView().down('#cbo_ddd').getValue(), // 단종품 미포함
        SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },
  onView2: function (pRecord) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('store_01');

    store.load({
      params: {
        ITEM_CODE: pRecord.get('MATERIAL_CODE'),
        MATERIAL_NAME: '',
        MATERIAL_SPEC: '',
        MATERIAL_FLAG: '', // 품목계정
        PLANT_CODE: '', // 사업장
        BOM_FLAG: '', // Bom 등록
        ADD_FLAG: '',
        SEARCH_NAME: '',
      },
      callback: function (records, op, success) {
        if (success) {
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },
  onView_01: function (record) {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();

    // var grid = me.getView().down('#grid_01');
    // var sm = grid.getSelectionModel().getSelection()[0];

    // 모든 소터 제거
    grid.getStore().getSorters().clear();

    // locked/normal grid 컬럼 모두 순회
    function clearSortCls(subGrid) {
      if (!subGrid) return;
      Ext.each(subGrid.columnManager.columns, function (column) {
        const el = column.getEl && column.getEl();
        if (el) {
          el.removeCls([
            'x-column-header-sort-ASC',
            'x-column-header-sort-DESC',
          ]);
        }
      });
    }

    // 메인 grid 컬럼
    clearSortCls(grid);

    // locked grid 컬럼 (있을 때만)
    clearSortCls(grid.lockedGrid);
    clearSortCls(grid.normalGrid);

    // store.removeAll();
    store.load({
      params: {
        MATERIAL_CODE: me.rRecord.get('MATERIAL_CODE'),
        DOCU_GBN: me.getView().down('#combo_fileGbn').getValue(),
        MNG_CREATE_FLAG: me.getView().down('#combo_MngListView').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          // grid.getSelectionModel().select(me.rSelect);

          if (records.length == 0) {
            return;
          }

          // store.on('filterchange', function () {
          //   grid.suspendLayouts();
          //   if (grid.lockedGrid) {
          //     grid.lockedGrid.getView().refresh();
          //     grid.normalGrid.getView().refresh();
          //   }
          //   grid.resumeLayouts(true);
          // });

          // grid.suspendLayouts();
          // if (grid.lockedGrid) {
          //   grid.lockedGrid.getView().refresh();
          //   grid.normalGrid.getView().refresh();
          // }
          // grid.resumeLayouts(true);
        }
      },
    });
  },
  onView_02: function (record) {
    var me = this;

    var grid = me.getView().down('#grid_03');
    var store = me.getViewModel().getStore('store_03');

    // store.removeAll();
    store.load({
      params: {
        MATERIAL_CODE: me.rRecord.get('MATERIAL_CODE'),
        MNG_CREATE_FLAG: me
          .getView()
          .down('#combo_MngfolderListView')
          .getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          // store.on('filterchange', function () {
          //   grid.suspendLayouts();
          //   if (grid.lockedGrid) {
          //     grid.lockedGrid.getView().refresh();
          //     grid.normalGrid.getView().refresh();
          //   }
          //   grid.resumeLayouts(true);
          // });

          // grid.suspendLayouts();
          // if (grid.lockedGrid) {
          //   grid.lockedGrid.getView().refresh();
          //   grid.normalGrid.getView().refresh();
          // }
          // grid.resumeLayouts(true);
        }
      },
    });
  },
  onNew: function (btn) {
    var me = this;
  },

  onReg: function () {
    var me = this;
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    me.rRecord = record;
    switch (rowmodel.view.grid.itemId) {
      case 'grid_01': {
        me.rSelect = index;
        me.onView_01(record);
        me.onView_02(record);
        break;
      }
    }
  },

  onCellClick_File: function (
    view,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts,
  ) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'DOCU_NAME') {
      var MATERIAL_CODE = record.get('CHILD_CODE').trim();
      var DOCU_CODE = record.get('FILE_CODE').trim();
      var DOCU_NAME = record.get('DOCU_NAME').trim();
      var FILE_EXT = record.get('FILE_EXT').trim();
      var VERSION = '0';

      if (DOCU_NAME == '파일없이 등록' || DOCU_CODE == '') {
        return;
      }

      //		var url = Ext.manifest.api_url + '/com/etc/jvFileDownload2?FileCode=' + DOCU_CODE + '&FileName=' + encodeURIComponent(DOCU_NAME) + '&FileExt=' + FILE_EXT + '&GubunCode=02';
      var url =
        Ext.manifest.api_url +
        '/com/etc/jvFileDownload5?FileCode=' +
        DOCU_CODE +
        '&FileName=' +
        encodeURIComponent(DOCU_NAME) +
        '&FileExt=' +
        FILE_EXT +
        '&GubunCode=02';

      me.onTCO403H_02_IUD(MATERIAL_CODE, DOCU_CODE, url); // 열람이력
    }
  },

  onCellClick_File3: function (
    view,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts,
  ) {
    var me = this;

    me.rRecord3 = record;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'DOCU_NAME') {
      var MATERIAL_CODE = record.get('CHILD_CODE').trim();
      var DOCU_CODE = record.get('FILE_CODE').trim();
      var DOCU_NAME = record.get('DOCU_NAME').trim();
      var FILE_EXT = record.get('FILE_EXT').trim();
      var VERSION = '0';

      if (DOCU_NAME == '파일없이 등록' || DOCU_CODE == '') {
        return;
      }

      //		var url = Ext.manifest.api_url + '/com/etc/jvFileDownload2?FileCode=' + DOCU_CODE + '&FileName=' + encodeURIComponent(DOCU_NAME) + '&FileExt=' + FILE_EXT + '&GubunCode=02';
      var url =
        Ext.manifest.api_url +
        '/com/etc/jvFileDownload5?FileCode=' +
        DOCU_CODE +
        '&FileName=' +
        encodeURIComponent(DOCU_NAME) +
        '&FileExt=' +
        FILE_EXT +
        '&GubunCode=02';

      me.onTCO403H_02_IUD(MATERIAL_CODE, DOCU_CODE, url); // 열람이력
    }
  },

  onTCO403H_02_IUD: function (MATERIAL_CODE, DOCU_CODE, url) {
    var myObj = {
      MATERIAL_CODE: MATERIAL_CODE,
      DOCU_CODE: DOCU_CODE,
      EMPLOYEE_NO: gUserId,
      VIEW_TIME: '',
      VIEW_FLAG: '',
      JIKWI: gLevelName,
    };
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/common/jvStoreFunction_TCO403H_02_IUD',
      method: 'POST',
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (fp, res) {
        window.open(url, '_self');
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('열람이력을 등록하는중에 문제가 발생하였습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'),
        );
      },
    });
  },
  onClearTriggerClick: function (field) {
    var me = this;

    var grid = field.up('grid');
    var store = grid.getStore();

    field.setValue();
    store.clearFilter();
    field.getTrigger('clear').hide();
  },

  onSetInterLock: function (grid, rowIndex, colIndex) {
    var me = this;

    const store = grid.getStore();
    const record = store.getAt(rowIndex);

    grid.setSelection(record);

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('인터락 설정'),
      width: '40%',
      height: '50%',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      bodyPadding: 5,
      items: [
        {
          xtype: 'form',
          title: replaceLocale('인터락 설정'),
          bodyPadding: 5,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'combo',
              fieldLabel: replaceLocale('인터락 설정'),
              itemId: 'cboInterLock',
              name: 'INTER_LOCK_FLAG',
              editable: false,
              allowBlank: false,
              displayField: 'CODE_NAME',
              valueField: 'CODE_ID',
              store: Ext.create('Ext.data.Store', {
                fields: ['CODE_ID', 'CODE_NAME'],
                data: [
                  { CODE_ID: '1', CODE_NAME: replaceLocale('설정') },
                  { CODE_ID: '0', CODE_NAME: replaceLocale('해제') },
                ],
              }),
            },
            {
              xtype: 'textareafield',
              fieldLabel: replaceLocale('사유'),
              name: 'INTER_LOCK_CNT',
              allowBlank: false,
            },
          ],
        },
        {
          xtype: 'grid',
          title: replaceLocale('인터락 설정 이력'),
          flex: 1,
          store: Ext.create('Ext.data.Store', {
            autoLoad: true,
            proxy: {
              type: 'ajax',
              api: {
                create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_02_IUD',
                read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_02_LIST',
                update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_02_IUD',
                destroy:
                  Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_02_IUD',
              },
              extraParams: {
                MATERIAL_CODE: me.rRecord.get('MATERIAL_CODE'),
              },
              reader: {
                type: 'json',
                rootProperty: 'data',
              },
              writer: {
                type: 'json',
                writeAllFields: true,
                encode: true,
                rootProperty: 'data',
              },
            },
          }),
          columns: [
            {
              xtype: 'gridcolumn',
              align: 'center',
              defaultWidth: 60,
              dataIndex: 'INTER_LOCK_FLAG_NAME',
              text: replaceLocale('상태'),
            },
            {
              xtype: 'datecolumn',
              width: 130,
              align: 'center',
              dataIndex: 'INTER_LOCK_APPLY_TIME',
              text: replaceLocale('적용일시'),
              renderer: function (value) {
                return (
                  value.substring(0, 4) +
                  '-' +
                  value.substring(4, 6) +
                  '-' +
                  value.substring(6, 8) +
                  ' ' +
                  value.substring(8, 10) +
                  ':' +
                  value.substring(10, 12)
                );
              },
            },
            {
              xtype: 'gridcolumn',
              flex: 1,
              dataIndex: 'INTER_LOCK_CNT',
              text: replaceLocale('사유'),
            },
            {
              xtype: 'gridcolumn',
              defaultWidth: 60,
              dataIndex: 'REG_MAN_NAME',
              text: replaceLocale('등록자'),
            },
            {
              xtype: 'datecolumn',
              width: 130,
              align: 'center',
              dataIndex: 'REG_TIME',
              text: replaceLocale('등록일시'),
              renderer: function (value) {
                return (
                  value.substring(0, 4) +
                  '-' +
                  value.substring(4, 6) +
                  '-' +
                  value.substring(6, 8) +
                  ' ' +
                  value.substring(8, 10) +
                  ':' +
                  value.substring(10, 12)
                );
              },
            },
          ],
        },
      ],
      buttons: [
        '->',
        {
          xtype: 'button',
          text: replaceLocale('저장'),
          listeners: {
            click: function (btn) {
              var form = win.down('form').getForm(),
                values = form.getFieldValues();

              const grid = win.down('grid');
              const store = grid.getStore();

              if (form.isValid()) {
                var record = {
                  MATERIAL_CODE: me.rRecord.get('MATERIAL_CODE'),
                  INTER_LOCK_GBN_CODE: '002',
                  INTER_LOCK_SEQ: 0,
                  INTER_LOCK_FLAG: win.down('#cboInterLock').getValue(),
                  INTER_LOCK_FLAG_NAME: win
                    .down('#cboInterLock')
                    .getDisplayValue(),
                  INTER_LOCK_APPLY_TIME: Ext.util.Format.date(
                    getServerDateSync(),
                    'YmdHi',
                  ),
                  INTER_LOCK_CNT: values.INTER_LOCK_CNT,
                  REG_MAN_CODE: gUserId,
                  REG_MAN_NAME: gBaseName,
                  REG_TIME: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
                  OPMAN_CODE: gUserId,
                  IUD: 'IU',
                };
                store.insert(0, record);
                store.sync({
                  success: function () {
                    showToast(
                      replaceLocale('알림'),
                      replaceLocale('Inter-Lock을 실행 하였습니다.'),
                    );
                    form.reset();
                    store.reload;
                  },
                });
              }
            },
          },
        },
        {
          xtype: 'button',
          text: replaceLocale('닫기'),
          ui: 'btnCls_other5',
          listeners: {
            click: function () {
              win.close();
            },
          },
        },
      ],
    });
    win.show();
  },

  onSearch_USE_EMP_NAME: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddUsers');
    win.getController().pCtrl = me;
    win.getController().pLocation = field.up('grid');
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부

    win.show();
  },

  onSetSingleUser: function (pGrid, pRecord) {
    var me = this;

    if (!me.rRecord3) {
      return;
    }

    me.rRecord3.set('SELECT', true);
    me.rRecord3.set('FOLDER_CHARGER_CODE', pRecord.get('EMPLOYEE_NO'));
    me.rRecord3.set('FOLDER_CHARGER_NAME', pRecord.get('BASE_NAME'));
    me.rRecord3.set('DEPARTMENT_CODE', pRecord.get('DEPARTMENT_CODE'));
    me.rRecord3.set('DEPARTMENT_NAME', pRecord.get('DEPARTMENT_NAME'));
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Search': {
        me.onView_SearchField(btn); // 검색어로 조회
        break;
      }
      case 'btn_SearchReset': {
        me.onReset_SearchField(btn); // 검색어 초기화
        break;
      }
      case 'btn_OptionApply': {
        me.onView_OptionField(btn); // 선택사항 적용
        break;
      }
      case 'btn_OptionReset': {
        me.onReset_OptionField(btn); // 선택사항 초기화
        break;
      }
      case 'btnMngFolderSave': {
        Ext.MessageBox.show({
          title: replaceLocale(TITLE_INFO),
          msg: replaceLocale(MESSAGE_REG_QUESTION),
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.INFO,
          fn: function (msg) {
            if (msg == 'yes') {
              me.onBtnMngFolderSave(btn, 'IU'); // 관리폴더저장
            }
          },
        });
        break;
      }
      case 'btnMngFolderDelete': {
        Ext.MessageBox.show({
          title: replaceLocale(TITLE_INFO),
          msg: replaceLocale(MESSAGE_DELETE_GRID),
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.WARNING,
          fn: function (msg) {
            if (msg == 'yes') {
              me.onBtnMngFolderSave(btn, 'D'); // 관리폴더저장
            }
          },
        });
        break;
      }
    }
  },

  onBtnMngFolderSave: function (btn, iud) {
    var me = this;

    const grid = btn.up('grid');
    const store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_CHECK_STORE),
      );
      return;
    }

    let isThere = false;
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('SELECT')) {
        isThere = true;

        // if (!record.get('PLAN_S_DATE')) {
        //   onCellEditFocusAlert(i, 'PLAN_S_DATE', grid);
        //   return;
        // }
        // if (!record.get('PLAN_E_DATE')) {
        //   onCellEditFocusAlert(i, 'PLAN_E_DATE', grid);
        //   return;
        // }
        // if (!record.get('EXE_S_DATE')) {
        //   onCellEditFocusAlert(i, 'EXE_S_DATE', grid);
        //   return;
        // }
        // if (!record.get('EXE_E_DATE')) {
        //   onCellEditFocusAlert(i, 'EXE_E_DATE', grid);
        //   return;
        // }
        // if (!record.get('FOLDER_CHARGER_NAME')) {
        //   onCellEditFocusAlert(i, 'FOLDER_CHARGER_NAME', grid);
        //   return;
        // }

        if (record.dirty) {
          record.set('OPMAN_CODE', gUserId);
          record.set('IUD', iud);
        }
      }
    }

    if (!isThere) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('선택된 행이 없습니다.'),
      );
      return;
    }

    store.sync({
      success: function () {
        showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
        store.reload();
      },
    });
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#SearchItemCode').getValue(),
      search2 = me.getView().down('#serchMaterialName').getValue(),
      search3 = me.getView().down('#serchMaterialSpec').getValue();

    if (search1 || search2 || search3) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#SearchItemCode').setValue('');
    me.getView().down('#serchMaterialName').setValue('');
    me.getView().down('#serchMaterialSpec').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cbo_MaterialFlag').getValue(),
      opt2 = me.getView().down('#cbo_PLANT').getValue(),
      opt3 = me.getView().down('#cbo_BomFlag').getValue(),
      opt4 = me.getView().down('#cbo_ddd').getValue();

    if (opt1 || opt2 || opt3 || opt4) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    me.getView().down('#cbo_MaterialFlag').setValue('');
    me.getView().down('#cbo_PLANT').setValue('');
    me.getView().down('#cbo_BomFlag').setValue('');
    me.getView().down('#cbo_ddd').setValue('0');
  },
});
