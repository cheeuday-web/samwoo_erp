Ext.define('iPlusERP.controller.CO.WCO500.WCO503_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO503_CT',

  rSelect: 0,
  rTopRecord: false,
  rRecord: false,
  rChkRecord: false,
  isThere: false,

  init: function () {
    this.control({
      WCO503_VW: {},
      'WCO503_VW grid': {
        itemcontextmenu: this.onItemContextMenu,
        select: this.onSelect,
        itemdblclick: this.onItemDblClick,

        beforeedit: function (editor, context) {
          if (context.record.get('BOM_LEVEL') === 0) {
            return false;
          }
        },
      },
      'WCO503_VW treepanel': {
        select: this.onSelect,
        itemdblclick: this.onItemDblClick,
      },
      'WCO503_VW #tf_Search2': {
        change: this.onChange,
      },
      'WCO503_VW #tf_Search3': {
        change: this.onChange,
      },
      'WCO503_VW button': {
        click: this.onBtn_Click,
      },
    });
  },

  onBtnExcel: function (btn) {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: '표준 BOM 등록' + 'Excel Upload',
      width: '60%',
      height: '60%',
      layout: 'fit',
      bodyPadding: 5,
      items: [
        {
          xtype: 'form',
          itemId: 'formFile',
          layout: 'fit',
          items: [
            {
              xtype: 'grid',
              flex: 1,
              store: Ext.create('Ext.data.Store', {
                data: [],
              }),
              tbar: [
                '->',

                {
                  xtype: 'filefield',
                  itemId: 'btn_01',
                  name: 'uploadFile',
                  buttonText: '엑셀업로드',
                  buttonConfig: {
                    ui: 'default-small',
                  },
                  margin: '0 30',
                  width: 70,
                  buttonOnly: true,
                  hideLabel: true,
                  listeners: {
                    change: function (btn) {
                      var upload = btn.fileInputEl.dom;
                      var files = upload.files;
                      if (files) {
                        // if (getFileType(files[0].name) != 'xls') {
                        // 	Ext.Msg.alert('알림', '확장자가 [.xls]인 파일만 가능합니다.');
                        // 	btn.fileInputEl.dom.value = '';
                        // 	return;
                        // }
                      }

                      var grid = btn.up('grid');
                      var store = grid.getStore();
                      const form = btn.up('form').getForm();
                      form.submit({
                        url:
                          Ext.manifest.api_url +
                          '/com/CO/WCO500/jvWCO503_01_EXCEL_LIST',
                        waitMsg: '엑셀 업로드중..',
                        success: function (fp, res) {
                          var obj = JSON.parse(res.response.responseText);
                          store.removeAll();

                          store.add(obj.data);
                        },
                        failure: function (form, action) {
                          Ext.Msg.alert(
                            '알림',
                            '엑셀 업로드중에 문제가 발생하였습니다.' +
                              '<br>' +
                              '계속 문제가 발생할 경우 관리자에게 문의하세요.',
                          );
                        },
                      });
                    },
                  },
                },
                {
                  xtype: 'button',
                  text: '엑셀양식 다운로드',
                  ui: 'default-small',
                  width: 130,
                  margin: '0 5 0 0',
                  listeners: {
                    click: function () {
                      var me = this,
                        url = 'resources/BOM_EXCEL.xlsx';
                      window.open(url, '_self');
                    },
                  },
                },
                {
                  xtype: 'button',
                  text: '검증',
                  margin: '0 5 0 0',
                  iconCls: 'x-fas fa-save',
                  ui: 'default-small',
                  listeners: {
                    click: function (btn) {
                      var grid = btn.up('grid');
                      var store = grid.getStore();
                      var arrays = [];
                      var level = 0;
                      var j = 0;
                      for (var i = 0; i < store.getCount(); i++) {
                        var record = store.getAt(i);

                        Ext.Ajax.request({
                          url:
                            Ext.manifest.api_url +
                            '/com/CO/WCO500/jvWCO503_03_LIST',
                          waitMsg: '검증중..',
                          params: {
                            ITEM_CODE: record.get('CHILD_CODE').toString(),
                          },
                          async: false,
                          success: function (response) {
                            var obj = JSON.parse(response.responseText);

                            var record2 = obj[0];
                            if (i == 0 || record.get('BOM_LEVEL') == '1') {
                              record.set(
                                'PARENT_CODE',
                                me.rTopRecord.get('ITEM_CODE').trim(),
                              );
                            } else {
                              if (level == record.get('BOM_LEVEL')) {
                                record.set(
                                  'PARENT_CODE',
                                  store
                                    .getAt(i - 1)
                                    .get('PARENT_CODE')
                                    .trim(),
                                );
                              } else if (level > record.get('BOM_LEVEL')) {
                                for (var a = store.getCount(); a > 1; a--) {
                                  var rec = store.getAt(a);
                                  if (rec != null) {
                                    record.set(
                                      'PARENT_CODE',
                                      rec.get('CHILD_CODE').trim(),
                                    );
                                  }
                                }
                              } else {
                                record.set(
                                  'PARENT_CODE',
                                  store
                                    .getAt(i - 1)
                                    .get('CHILD_CODE')
                                    .trim(),
                                );
                              }
                            }
                            level = record.get('BOM_LEVEL');
                            record.set(
                              'MATERIAL_CODE',
                              me.rTopRecord.get('MATERIAL_CODE').trim(),
                            );
                            record.set(
                              'MATERIAL_FLAG_NAME',
                              record2.MATERIAL_FLAG_NAME
                                ? record2.MATERIAL_FLAG_NAME
                                : '',
                            );
                            record.set('VIEW_SEQ', 0);
                            record.set(
                              'MATERIAL_NAME',
                              record2.MATERIAL_NAME
                                ? record2.MATERIAL_NAME
                                : '',
                            );
                            record.set(
                              'MATERIAL_SPEC',
                              record2.MATERIAL_SPEC
                                ? record2.MATERIAL_SPEC
                                : '',
                            );
                            record.set(
                              'NEED_QUNTINITY',
                              record.get('NEED_QUNTINITY')
                                ? record.get('NEED_QUNTINITY')
                                : 1,
                            );
                            arrays.push(record.data);
                            //var asd = record2.BOM_LEVEL  + '/' +record2.PARENT_CODE  + '/' + record2.ITEM_CODE + '/' + record2.CHILD_CODE;

                            // store.add(arrays);
                            //me.BomCheck(key,store);
                          },
                          failure: function () {
                            Ext.Msg.alert(
                              '알림',
                              '구성품 정보를 가져오는중에 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                            );
                            return;
                          },
                        });
                      }
                    },
                  },
                },
                {
                  xtype: 'button',
                  text: '저장',
                  margin: '0 5 0 0',
                  iconCls: 'x-fas fa-save',
                  ui: 'default-small',
                  listeners: {
                    click: function (btn) {
                      //	var me = this;
                      var grid = btn.up('grid');
                      var store = grid.getStore();

                      var grid_bom = me.getView().down('#grid_BOM');
                      var store2 = grid_bom.getStore();
                      if (store2.data.length > 1) {
                        me.onSet_Material_Excel();
                      }

                      var records = [];
                      for (var i = 0; i < store.getCount(); i++) {
                        var record = store.getAt(i);
                        //으악~
                        if (record.get('MATERIAL_NAME') == '') {
                          Ext.Msg.alert('알림', '검증버튼을 눌러주세요.');
                          return;
                        }
                        var record = store.getAt(i);
                        record.set(
                          'ITEM_CODE',
                          me.rTopRecord.get('MATERIAL_CODE').trim(),
                        );
                        record.set(
                          'COL_SEQ',
                          record.get('COL_SEQ') ? record.get('COL_SEQ') : 0,
                        );
                        record.set('BOM_LEVEL', record.get('BOM_LEVEL'));
                        record.set('BOM_FLAG', '0');
                        record.set('VIEW_SEQ', i);
                        record.set(
                          'PARENT_CODE',
                          record.get('PARENT_CODE')
                            ? record.get('PARENT_CODE')
                            : '',
                        );
                        record.set(
                          'CHILD_CODE',
                          record.get('CHILD_CODE')
                            ? record.get('CHILD_CODE')
                            : '',
                        );
                        record.set(
                          'NEED_QUNTINITY',
                          record.get('NEED_QUNTINITY')
                            ? record.get('NEED_QUNTINITY')
                            : 0,
                        );
                        record.set('OPMAN_CODE', gUserId);
                        record.set('IUD', 'IU');

                        records.push(record.data);
                      }

                      Ext.Ajax.request({
                        url:
                          Ext.manifest.api_url +
                          '/com/CO/WCO500/jvWCO503_02_IUD',
                        method: 'POST',
                        params: {
                          data: Ext.util.JSON.encode(records),
                        },
                        success: function (response) {
                          showToast('알림', btn.text + '되었습니다.');
                          me.onView();
                          win.close();
                        },
                        failure: function () {
                          return;
                        },
                      });

                      //
                    },
                  },
                },
                {
                  xtype: 'button',
                  text: '닫기',
                  iconCls: 'x-fas fa-times',
                  ui: 'default-small',
                  listeners: {
                    click: function () {
                      win.close();
                    },
                  },
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: '레벨',
                  xtype: 'gridcolumn',
                  width: 40,
                  dataIndex: 'BOM_LEVEL',
                },
                //                        {
                //                            text: '품목코드',
                //                            width: gColdWidth_MaterialCode,
                //                            dataIndex: 'ITEM_CODE',
                //                            xtype: 'gridcolumn',
                //                            hidden: true
                //                        },
                {
                  text: '품목</br>계정',
                  width: 70,
                  dataIndex: 'MATERIAL_FLAG_NAME',
                  xtype: 'gridcolumn',
                },
                {
                  width: 90,
                  dataIndex: 'PARENT_CODE',
                  xtype: 'gridcolumn',
                  text: '부모품목코드',
                  //    hidden:true
                },
                {
                  width: 90,
                  xtype: 'gridcolumn',
                  dataIndex: 'CHILD_CODE',
                  text: '본 품목코드',
                  //    hidden:true
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_NAME',
                  text: '품목명',
                  width: gColdWidth_MaterialName,
                },
                {
                  text: '규격',
                  width: gColdWidth_MaterialSpec,
                  dataIndex: 'MATERIAL_SPEC',
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'NEED_QUNTINITY',
                  width: 80,
                  format: '0,000.000',
                  text: '소요량',
                  sortable: false,
                  editor: {
                    xtype: 'numberfield',
                    fieldStyle: 'text-align:right;',
                    decimalPrecision: 3,
                    selectOnFocus: true,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                },
              ],
            },
          ],
        },
      ],
    });
    win.show();
  },

  onBtnExcelUploadReg: function (btn) {
    var me = this;

    var materialCode = me.getView().down('#tf_Material_code').getValue();
    if (!materialCode) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('표준BOM을 등록할 제품코드가 선택되지 않았습니다.'),
      );
      me.getView().down('#tf_Material_code').focus();
      return;
    }

    var gridMain = me.getView().down('#grid_BOM');
    var storeMain = gridMain.getStore();

    var emptyRows = [];
    for (var i = 0; i < 200; i++) {
      emptyRows.push({
        NEED_QUNTINITY: 1,
      });
    }

    var pasteStore = Ext.create('Ext.data.Store', {
      fields: [
        { name: 'BOM_LEVEL', type: 'int' },
        { name: 'CHILD_CODE', type: 'string' },
        { name: 'NEED_QUNTINITY', type: 'number' },
        { name: 'ETC', type: 'string' },
        { name: 'PARENT_CODE', type: 'string' },
        { name: 'COL_SEQ', type: 'int' },
        { name: 'PARENT_SEQ', type: 'int' },
        { name: 'MATERIAL_FLAG_NAME', type: 'string' },
        { name: 'MATERIAL_NAME', type: 'string' },
        { name: 'MATERIAL_SPEC', type: 'string' },
        { name: 'STATUS_FLAG', type: 'string' },
        { name: 'STATUS_TEXT', type: 'string' },
      ],
      data: emptyRows,
    });

    var win = Ext.create('Ext.window.Window', {
      title: replaceLocale('표준BOM 엑셀 복사 등록'),
      width: '50%',
      height: '70%',
      layout: 'fit',
      bodyPadding: 5,
      items: [
        {
          xtype: 'grid',
          itemId: 'grid_ExcelCopy',
          store: pasteStore,
          selModel: {
            type: 'spreadsheet',
            columnSelect: true,
            extensible: false,
            enablePaste: true,
          },
          forceFit: true,
          plugins: [
            {
              ptype: 'clipboard',
            },
            {
              ptype: 'cellediting',
              clicksToEdit: 2,
              pluginId: 'cellEdit',
            },
          ],
          tbar: [
            {
              xtype: 'displayfield',
              value:
                '<i class="fas fa-info-circle"></i> ' +
                replaceLocale(
                  '엑셀 데이터를 복사(Ctrl+C)하여 그리드에 붙여넣기(Ctrl+V) 하세요.',
                ),
              fieldStyle: 'color:red',
              margin: '0 0 -4 0',
            },
            '->',
            {
              xtype: 'button',
              itemId: 'btn_ExcelCopyValidate',
              text: replaceLocale('검증'),
              ui: 'btnCls_other2',
              handler: function (btn) {
                me.onValidateExcelCopy(btn.up('grid'));
              },
            },
          ],
          columns: [
            {
              xtype: 'gridcolumn',
              dataIndex: 'STATUS_TEXT',
              text: replaceLocale('상태'),
              width: 90,
              align: 'center',
              renderer: function (value, meta, record) {
                if (record.get('STATUS_FLAG') === '1') {
                  meta.tdStyle =
                    'background-color:#d32f2f;color:#fff;font-weight:bold;';
                } else if (record.get('STATUS_FLAG') === '0') {
                  meta.tdStyle =
                    'background-color:#388e3c;color:#fff;font-weight:bold;';
                } else {
                  meta.tdStyle = 'background-color:#f0f0f0;color:#666;';
                }
                return value || '';
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'BOM_LEVEL',
              text: '<font color="#FF006C">*</font>' + replaceLocale('레벨'),
              width: 60,
              align: 'center',
              cls: 'editColumnCls',
              editor: {
                xtype: 'numberfield',
                decimalPrecision: 0,
                minValue: 1,
                hideTrigger: true,
                keyNavEnabled: false,
                mouseWheelEnabled: false,
              },
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'CHILD_CODE',
              text:
                '<font color="#FF006C">*</font>' + replaceLocale('구성품코드'),
              width: 140,
              cls: 'editColumnCls',
              editor: {
                xtype: 'textfield',
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'NEED_QUNTINITY',
              text: '<font color="#FF006C">*</font>' + replaceLocale('소요량'),
              width: 80,
              format: '0,000.000',
              cls: 'editColumnCls',
              editor: {
                xtype: 'numberfield',
                decimalPrecision: 3,
                hideTrigger: true,
                keyNavEnabled: false,
                mouseWheelEnabled: false,
              },
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'ETC',
              text: '<font color="#FF006C">*</font>' + replaceLocale('비고'),
              flex: 1,
              cls: 'editColumnCls',
              editor: {
                xtype: 'textfield',
              },
            },
            {
              dataIndex: 'PARENT_CODE',
              text: replaceLocale('상위코드'),
              width: 140,
              align: 'right',
              renderer: function (value, meta) {
                meta.tdStyle = 'background-color:#f0f0f0;';
                return value;
              },
            },
            {
              dataIndex: 'COL_SEQ',
              text: replaceLocale('순번'),
              width: 80,
              align: 'right',
              renderer: function (value, meta) {
                meta.tdStyle = 'background-color:#f0f0f0;';
                return value;
              },
            },
            {
              dataIndex: 'PARENT_SEQ',
              text: replaceLocale('상위순번'),
              width: 90,
              align: 'right',
              renderer: function (value, meta) {
                meta.tdStyle = 'background-color:#f0f0f0;';
                return value;
              },
            },
          ],
        },
      ],
      buttons: [
        '->',
        {
          xtype: 'button',
          itemId: 'btn_ExcelCopySave',
          text: replaceLocale('저장'),
          ui: 'default-small',
          handler: function (btn) {
            // 저장 확인 창
            Ext.Msg.confirm(
              replaceLocale('확인'),
              replaceLocale('표준BOM을 저장하시겠습니까?'),
              function (choice) {
                if (choice !== 'yes') {
                  return;
                }

                var win = btn.up('window');
                var grid = win ? win.down('#grid_ExcelCopy') : null;
                if (!grid) {
                  Ext.Msg.alert(
                    replaceLocale('알림'),
                    replaceLocale('저장할 그리드를 찾을 수 없습니다.'),
                  );
                  return;
                }
                // if (!me.onValidateExcelCopy(grid)) {
                //   return;
                // }

                var store = grid.getStore();
                var records = [];
                var hasInvalidItem = false;
                var validItemCount = 0;
                var view_seq = 0;
                var toNull = function (value) {
                  return value === '' || value == null ? null : value;
                };
                var normalizeRecordData = function (data) {
                  var copy = Ext.apply({}, data);
                  delete copy.id;
                  copy.CHILD_CODE = toNull(copy.CHILD_CODE);
                  copy.PARENT_CODE = toNull(copy.PARENT_CODE);
                  copy.PARENT_SEQ = toNull(copy.PARENT_SEQ);
                  copy.ETC = toNull(copy.ETC);
                  copy.MATERIAL_FLAG_NAME = toNull(copy.MATERIAL_FLAG_NAME);
                  copy.MATERIAL_NAME = toNull(copy.MATERIAL_NAME);
                  copy.MATERIAL_SPEC = toNull(copy.MATERIAL_SPEC);
                  copy.STATUS_FLAG = toNull(copy.STATUS_FLAG);
                  copy.STATUS_TEXT = toNull(copy.STATUS_TEXT);
                  return copy;
                };
                var materialCode = me
                  .getView()
                  .down('#tf_Material_code')
                  .getValue();

                for (var i = 0; i < store.getCount(); i++) {
                  var record = store.getAt(i);
                  if (!record.get('CHILD_CODE')) {
                    continue;
                  }

                  // STATUS_FLAG 검증 및 카운트
                  if (
                    record.get('STATUS_FLAG') === '0' ||
                    record.get('STATUS_FLAG') === 0
                  ) {
                    // 검증된 항목만 records 배열에 추가
                    validItemCount++;

                    record.set('ITEM_CODE', materialCode);
                    record.set(
                      'COL_SEQ',
                      record.get('COL_SEQ') ? record.get('COL_SEQ') : 0,
                    );
                    record.set('BOM_LEVEL', record.get('BOM_LEVEL'));
                    record.set('BOM_FLAG', '0');
                    record.set('VIEW_SEQ', view_seq++);
                    record.set(
                      'PARENT_CODE',
                      toNull(record.get('PARENT_CODE')),
                    );
                    record.set('CHILD_CODE', toNull(record.get('CHILD_CODE')));
                    record.set(
                      'NEED_QUNTINITY',
                      record.get('NEED_QUNTINITY')
                        ? record.get('NEED_QUNTINITY')
                        : 0,
                    );
                    record.set('PARENT_SEQ', toNull(record.get('PARENT_SEQ')));
                    record.set('ETC', toNull(record.get('ETC')));
                    record.set(
                      'MATERIAL_FLAG_NAME',
                      toNull(record.get('MATERIAL_FLAG_NAME')),
                    );
                    record.set(
                      'MATERIAL_NAME',
                      toNull(record.get('MATERIAL_NAME')),
                    );
                    record.set(
                      'MATERIAL_SPEC',
                      toNull(record.get('MATERIAL_SPEC')),
                    );
                    record.set(
                      'STATUS_FLAG',
                      toNull(record.get('STATUS_FLAG')),
                    );
                    record.set(
                      'STATUS_TEXT',
                      toNull(record.get('STATUS_TEXT')),
                    );
                    record.set('OPMAN_CODE', gUserId);
                    record.set('IUD', 'IU');
                    records.push(normalizeRecordData(record.data));
                  } else {
                    // 검증되지 않은 항목
                    hasInvalidItem = true;
                  }
                }

                if (hasInvalidItem) {
                  Ext.Msg.alert(
                    replaceLocale('알림'),
                    replaceLocale(
                      '검증되지 않은 품목이 있습니다. 검증 후 저장해 주세요.',
                    ),
                  );
                  return;
                }

                // 검증된 항목이 없으면 저장 불가
                if (validItemCount === 0) {
                  Ext.Msg.alert(
                    replaceLocale('알림'),
                    replaceLocale(
                      '검증된 항목이 없습니다. 검증을 진행한 후 저장해 주세요.',
                    ),
                  );
                  return;
                }

                // 최상위 품목(0레벨) 추가
                records.unshift(
                  normalizeRecordData({
                    ITEM_CODE: materialCode,
                    BOM_LEVEL: 0,
                    BOM_FLAG: '0',
                    CHILD_CODE: null,
                    NEED_QUNTINITY: 0,
                    PARENT_CODE: null,
                    COL_SEQ: 0,
                    PARENT_SEQ: null,
                    VIEW_SEQ: 0,
                    OPMAN_CODE: gUserId,
                    IUD: 'IU',
                  }),
                );

                if (win && win.getEl()) {
                  win.getEl().mask(replaceLocale('데이터 저장중..'));
                }

                Ext.Ajax.request({
                  url:
                    Ext.manifest.api_url +
                    '/com/CO/WCO500/jvWCO503_01_IUD_EXCEL',
                  method: 'POST',
                  params: {
                    data: Ext.util.JSON.encode(records),
                  },
                  success: function (response) {
                    var obj = response.responseText
                      ? Ext.JSON.decode(response.responseText)
                      : response.responseJson;

                    if (obj && obj.success == 'false') {
                      Ext.Msg.alert('알림', obj.message);
                      return;
                    }

                    showToast('알림', '저장되었습니다.');
                    me.onView();
                  },
                  failure: function () {
                    return;
                  },
                  callback: function () {
                    if (win && win.getEl()) {
                      win.getEl().unmask();
                      win.close();
                    }
                  },
                });
              },
            );
          },
        },
        {
          xtype: 'button',
          text: replaceLocale('닫기'),
          ui: 'btnCls_other5',
          handler: function () {
            win.close();
          },
        },
      ],
    });

    win.show();
  },

  onValidateExcelCopy: function (grid, callback) {
    var me = this;

    var materialCode = me.getView().down('#tf_Material_code').getValue();
    if (!materialCode) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('표준BOM을 등록할 제품코드가 선택되지 않았습니다.'),
      );
      return false;
    }

    var store = grid.getStore();
    var validRecords = [];
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      // 구성품코드가 있는 행만 검증 대상에 포함
      if (record.get('CHILD_CODE')) {
        validRecords.push(record);
      }
    }

    if (validRecords.length === 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('구성품내역이 없습니다.'),
      );
      return false;
    }

    var plugin = grid.getPlugin('cellEdit');

    for (var r = 0; r < validRecords.length; r++) {
      var cur = validRecords[r];
      var level = Number(cur.get('BOM_LEVEL') || 0);
      if (level <= 0) {
        if (plugin) {
          plugin.startEdit(
            cur,
            grid.columnManager.getHeaderByDataIndex('BOM_LEVEL'),
          );
        }
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('1레벨이상의 레벨을 입력하십시요.'),
        );
        return false;
      }

      if (!cur.get('CHILD_CODE')) {
        if (plugin) {
          plugin.startEdit(
            cur,
            grid.columnManager.getHeaderByDataIndex('CHILD_CODE'),
          );
        }
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('구성품코드를 입력하십시요.'),
        );
        return false;
      }

      var qty = Number(cur.get('NEED_QUNTINITY') || 0);
      if (qty === 0) {
        if (plugin) {
          plugin.startEdit(
            cur,
            grid.columnManager.getHeaderByDataIndex('NEED_QUNTINITY'),
          );
        }
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('소요량을 입력하십시요.'),
        );
        return false;
      }
    }

    for (var s = 0; s < validRecords.length; s++) {
      validRecords[s].set('COL_SEQ', s + 1);
    }

    for (var i2 = 0; i2 < validRecords.length; i2++) {
      var record2 = validRecords[i2];
      var tLevel = Number(record2.get('BOM_LEVEL') || 0);
      if (tLevel === 1) {
        record2.set('PARENT_SEQ', 0);
        record2.set('PARENT_CODE', materialCode);
      } else if (tLevel > 1) {
        var found = false;
        for (var j = i2 - 1; j >= 0; j--) {
          var prev = validRecords[j];
          if (tLevel - 1 === Number(prev.get('BOM_LEVEL') || 0)) {
            record2.set('PARENT_SEQ', Number(prev.get('COL_SEQ')));
            record2.set('PARENT_CODE', prev.get('CHILD_CODE'));
            found = true;
            break;
          }
        }
        if (!found) {
          if (plugin) {
            plugin.startEdit(
              record2,
              grid.columnManager.getHeaderByDataIndex('BOM_LEVEL'),
            );
          }
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('상위 레벨을 찾을 수 없습니다.'),
          );
          return false;
        }
      }
    }

    for (var c = 0; c < validRecords.length; c++) {
      var check = validRecords[c];
      if (!check.get('COL_SEQ') && check.get('COL_SEQ') !== 0) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('자식코드의 순번값이 취득되지 않았습니다.'),
        );
        return false;
      }
      if (check.get('PARENT_SEQ') === '' || check.get('PARENT_SEQ') == null) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('해당 구성품의 부모코드의 순번이 취득되지 않았습니다.'),
        );
        return false;
      }
      if (!check.get('PARENT_CODE')) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('해당 구성품의 상위코드가 취득되지 않았습니다.'),
        );
        return false;
      }
    }

    var itemCodes = [];
    var requestItems = [];
    var recordByCode = {};
    var normalizeCode = function (code) {
      return String(code == null ? '' : code).trim();
    };

    var setStatusByCode = function (code, flag, text) {
      var recordsByCode = recordByCode[code] || [];
      for (var idx = 0; idx < recordsByCode.length; idx++) {
        recordsByCode[idx].set('STATUS_FLAG', flag);
        recordsByCode[idx].set('STATUS_TEXT', text || '');
      }
    };

    var setMasterInfoByCode = function (code, masterInfo) {
      var recordsByCode = recordByCode[code] || [];
      for (var idx = 0; idx < recordsByCode.length; idx++) {
        recordsByCode[idx].set(
          'MATERIAL_FLAG_NAME',
          masterInfo.MATERIAL_FLAG_NAME || '',
        );
        recordsByCode[idx].set('MATERIAL_NAME', masterInfo.MATERIAL_NAME || '');
        recordsByCode[idx].set('MATERIAL_SPEC', masterInfo.MATERIAL_SPEC || '');
      }
    };

    var uniqueCodeMap = {};
    for (var k = 0; k < validRecords.length; k++) {
      var vRecord = validRecords[k];
      var code = normalizeCode(vRecord.get('CHILD_CODE'));
      vRecord.set('CHILD_CODE', code);
      vRecord.set('STATUS_FLAG', '');
      vRecord.set('STATUS_TEXT', '');
      if (!recordByCode[code]) {
        recordByCode[code] = [];
      }
      recordByCode[code].push(vRecord);

      if (!uniqueCodeMap[code]) {
        uniqueCodeMap[code] = true;
        itemCodes.push(code);
        requestItems.push({ ITEM_CODE: code });
      }
    }

    var recordValid = true;
    var win = grid.up('window');
    if (win && win.getEl()) {
      win.getEl().mask(replaceLocale('데이터 검증중..'));
    }
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_03_LIST',
      params: {
        ITEM_CODES: Ext.util.JSON.encode(requestItems),
      },
      success: function (response) {
        var obj = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;

        var dataList = obj && obj.data ? obj.data : obj;
        var missingCodes = [];

        // 응답이 비어있으면 요청한 모든 품목이 없다는 의미
        if (!dataList || dataList.length === 0) {
          missingCodes = itemCodes.slice(); // itemCodes 전체 복사

          // 없는 코드들의 상태를 그리드에 표시
          for (var i4 = 0; i4 < itemCodes.length; i4++) {
            var itemCode = itemCodes[i4];
            setStatusByCode(itemCode, '1', '미등록');
          }

          // 없는 코드 목록을 명시적으로 표시
          Ext.Msg.alert(
            '알림',
            '품목마스터에 없는 코드가 있습니다.<br>' + missingCodes.join(', '),
          );
          recordValid = false;
          // 그리드 새로고침하여 상태 표시 업데이트
          grid.getView().refresh();
          return;
        }

        var masterByCode = {};
        for (var i3 = 0; i3 < dataList.length; i3++) {
          var master = dataList[i3];
          var masterCode = normalizeCode(
            master.ITEM_CODE || master.MATERIAL_CODE || master.CHILD_CODE,
          );
          if (masterCode) {
            masterByCode[masterCode] = master;
          }
        }

        // missingCodes 루프: 요청한 코드 중 응답에 없는 것 찾기
        for (var i4 = 0; i4 < itemCodes.length; i4++) {
          var itemCode = itemCodes[i4];
          var masterInfo = masterByCode[itemCode];
          if (!masterInfo) {
            // 응답에 없는 코드 처리
            missingCodes.push(itemCode);
            setStatusByCode(itemCode, '1', '미등록');
            continue;
          }

          var backendFlag =
            masterInfo.FLAG != null
              ? String(masterInfo.FLAG)
              : masterInfo.STATUS_FLAG != null
                ? String(masterInfo.STATUS_FLAG)
                : '0';
          var backendStatusText = masterInfo.STATUS_TEXT || '';

          // 백엔드 플래그 기준 상태 처리
          if (backendFlag === '1') {
            missingCodes.push(itemCode);
            setStatusByCode(itemCode, '1', backendStatusText || '미등록');
            continue;
          }

          // 정상 상태
          setStatusByCode(itemCode, '0', backendStatusText || '정상');
          setMasterInfoByCode(itemCode, masterInfo);
        }

        if (missingCodes.length > 0) {
          Ext.Msg.alert(
            '알림',
            '품목마스터에 없는 코드가 있습니다.<br>' + missingCodes.join(', '),
          );
          // 그리드 새로고침하여 상태 표시 업데이트
          grid.getView().refresh();
          recordValid = false;
          return;
        }
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '구성품 정보를 가져오는중에 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        );
        recordValid = false;
      },
      callback: function () {
        if (win && win.getEl()) {
          win.getEl().unmask();
        }

        // 검증 완료 후 그리드 새로고침
        if (recordValid) {
          grid.getView().refresh();
        }

        // 콜백 함수가 있으면 결과 전달
        if (callback) {
          callback(recordValid);
        }
      },
    });
  },
  onDelete: function () {
    var me = this;

    if (!me.rTopRecord) {
      Ext.Msg.alert('알림', '제품을 선택하세요.');
      return;
    }

    var grid = me.getView().down('#grid_BOM');
    var store = grid.getStore();

    Ext.MessageBox.show({
      title: '알림',
      msg: '등록된 BOM정보를 삭제하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            record.set('OPMAN_CODE', gUserId);
            record.set('IUD', 'D');
          }

          store.sync({
            success: function () {
              showToast('알림', '삭제 하였습니다.');
              me.onView();
            },
            callback: function () {
              return;
            },
          });
        }
      },
    });
  },

  normalizeBomCode: function (code) {
    return String(code == null ? '' : code).trim();
  },

  isBomAncestorMaterial: function (store, baseRecord, materialCode) {
    var targetCode = this.normalizeBomCode(materialCode);
    var baseIndex = store.indexOf(baseRecord);
    var targetLevel = Number(baseRecord.get('BOM_LEVEL'));

    if (!targetCode || baseIndex < 0) {
      return false;
    }

    for (var i = baseIndex - 1; i >= 0; i--) {
      var checkRecord = store.getAt(i);
      var checkLevel = Number(checkRecord.get('BOM_LEVEL'));

      if (checkLevel < targetLevel) {
        if (
          this.normalizeBomCode(checkRecord.get('CHILD_CODE')) === targetCode
        ) {
          return true;
        }
        targetLevel = checkLevel;
        if (targetLevel === 0) {
          break;
        }
      }
    }

    return false;
  },

  hasBomDuplicateInParentLevel: function (
    store,
    parentCode,
    bomLevel,
    materialCode,
    excludeRecord,
  ) {
    var parent = this.normalizeBomCode(parentCode);
    var targetCode = this.normalizeBomCode(materialCode);
    var level = Number(bomLevel);

    if (!targetCode) {
      return false;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var checkRecord = store.getAt(i);
      if (excludeRecord && checkRecord === excludeRecord) {
        continue;
      }

      if (
        this.normalizeBomCode(checkRecord.get('PARENT_CODE')) === parent &&
        Number(checkRecord.get('BOM_LEVEL')) === level &&
        this.normalizeBomCode(checkRecord.get('CHILD_CODE')) === targetCode
      ) {
        return true;
      }
    }

    return false;
  },

  onSetMultiMaterial: function (location, cStore) {
    var me = this;
    var grid = location;
    var store = grid.getStore();

    var arrays = [],
      cnt = cStore.getCount(),
      overapCheck = false,
      overapMaterial = [];
    /*
        cStore: 도움창에서 선택한 BOM데이타의 Store
        선택된 BOM 데이타만큼 루프를 돈다.
        */
    cStore.each(function (record, index) {
      var isThare = false;

      var materialCode = me.normalizeBomCode(record.get('MATERIAL_CODE'));
      var childCode = me.normalizeBomCode(me.rRecord.get('CHILD_CODE'));

      if (
        materialCode === childCode ||
        me.isBomAncestorMaterial(store, me.rRecord, materialCode) ||
        me.hasBomDuplicateInParentLevel(
          store,
          childCode,
          Number(me.rRecord.get('BOM_LEVEL')) + 1,
          materialCode,
        )
      ) {
        isThare = true;
        overapCheck = true;
        overapMaterial.push(record.get('MATERIAL_NAME'));
      }

      if (isThare) {
        overapCheck = true;
      } else {
        Ext.Ajax.request({
          url: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_LIST',
          params: {
            MATERIAL_CODE: record.get('MATERIAL_CODE'),
          },
          async: false,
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

            isThare = false;

            if (obj.data.length > 0) {
              for (var i = 0; i < obj.data.length; i++) {
                var record2 = obj.data[i];

                if (me.rRecord.get('CHILD_CODE') == record2.CHILD_CODE) {
                  isThare = true;
                  overapCheck = true;
                }
              }
            }
            if (!isThare) {
              record.set('ITEM_CODE', me.rTopRecord.get('MATERIAL_CODE'));
              record.set('PARENT_CODE', me.rRecord.get('CHILD_CODE'));
              record.set('CHILD_CODE', record.get('MATERIAL_CODE'));
              record.set(
                'KEY_CODE',
                me.rRecord.get('CHILD_CODE') +
                  '/' +
                  record.get('MATERIAL_CODE'),
              );
              record.set('COL_SEQ', 0);
              record.set('CHILD_CNT', obj.length);
              record.set('BOM_LEVEL', Number(me.rRecord.get('BOM_LEVEL')) + 1);
              record.set('NEED_QUNTINITY', 1);
              record.set('REG_TIME', '');
              record.set('DELETE_FLAG', false);

              arrays.push(record.copy(null));

              for (var i = 0; i < obj.data.length; i++) {
                var record2 = obj.data[i];
                record2.ITEM_CODE = me.rTopRecord.get('MATERIAL_CODE');
                record2.KEY_CODE =
                  me.rRecord.get('CHILD_CODE') +
                  '/' +
                  record.get('MATERIAL_CODE');
                record2.COL_SEQ = 0;
                record2.VIEW_SEQ = 0;
                record2.BOM_LEVEL =
                  Number(record.get('BOM_LEVEL')) + Number(record2.BOM_LEVEL);
                record2.NEED_QUNTINITY =
                  Number(record2.NEED_QUNTINITY) > 0
                    ? Number(record2.NEED_QUNTINITY)
                    : 1;
                arrays.push(record2);
              }
            }
          },
          failure: function () {
            Ext.Msg.alert(
              '알림',
              '구성품 정보를 가져오는중에 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
            );
            return;
          },
        });
      }
    });

    if (me.rRecord.get('OWNER_ITEM_FLAG') == '1') {
      store.add(arrays);
    } else {
      store.insert(me.rSelect + 1, arrays);
    }

    grid.getView().refresh();

    if (overapCheck) {
      Ext.Msg.alert(
        '알림',
        '중복된 품목<span style="font-weight:bold;">[' +
          overapMaterial +
          ']</span>이 있어서 자동으로 제외되었습니다.',
      );
      return;
    }
  },
  onChangeMaterial: function (location, pRecord) {
    var me = this;
    var grid = location;
    var store = grid.getStore();
    var targetRecord = pRecord;

    if (targetRecord && targetRecord.isStore) {
      targetRecord = targetRecord.getAt(0);
    }

    if (!targetRecord) {
      Ext.Msg.alert('알림', '변경할 품목을 선택하세요.');
      return;
    }

    var preservedNeedQuntinity = me.rRecord.get('NEED_QUNTINITY');
    // store.remove(me.rRecord);

    if (
      me.hasBomDuplicateInParentLevel(
        store,
        me.rRecord.get('PARENT_CODE'),
        Number(me.rRecord.get('BOM_LEVEL')),
        targetRecord.get('MATERIAL_CODE'),
        me.rRecord,
      )
    ) {
      Ext.Msg.alert(
        '알림',
        '중복된 품목<span style="font-weight:bold;">[' +
          targetRecord.get('MATERIAL_NAME') +
          ']</span>이 있어서 자동으로 제외되었습니다.',
      );
      return;
    }

    var records = []; // record(하위구성품도) 먼저 지우고
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (me.rSelect == i) {
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');
        records.push(record);
      }

      if (me.rSelect < i) {
        if (me.rRecord.get('BOM_LEVEL') >= record.get('BOM_LEVEL')) {
          break;
        }
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');
        records.push(record);
      }
    }
    store.remove(records);

    var arrays = [],
      overapCheck = false,
      overapMaterial = [];

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_LIST',
      params: {
        MATERIAL_CODE: targetRecord.get('MATERIAL_CODE'),
        ALTER_MATERIAL_CODE: targetRecord.get('MATERIAL_CODE'),
      },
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

        isThare = false;

        if (obj.data.length > 0) {
          for (var i = 0; i < obj.data.length; i++) {
            var record2 = obj.data[i];

            if (me.rRecord.get('CHILD_CODE') == record2.CHILD_CODE) {
              isThare = true;
              overapCheck = true;
            }
          }
        }

        if (!isThare) {
          targetRecord.set('ITEM_CODE', me.rTopRecord.get('MATERIAL_CODE'));
          targetRecord.set('PARENT_CODE', me.rRecord.get('PARENT_CODE'));
          targetRecord.set('CHILD_CODE', targetRecord.get('MATERIAL_CODE'));
          targetRecord.set(
            'KEY_CODE',
            me.rRecord.get('CHILD_CODE') +
              '/' +
              targetRecord.get('MATERIAL_CODE'),
          );
          targetRecord.set('COL_SEQ', 0);
          targetRecord.set('CHILD_CNT', obj.length);
          targetRecord.set('BOM_LEVEL', Number(me.rRecord.get('BOM_LEVEL')));
          targetRecord.set(
            'NEED_QUNTINITY',
            preservedNeedQuntinity === null ||
              preservedNeedQuntinity === undefined ||
              preservedNeedQuntinity === ''
              ? 1
              : preservedNeedQuntinity,
          );
          targetRecord.set('REG_TIME', '');
          targetRecord.set('DELETE_FLAG', false);

          arrays.push(targetRecord.copy(null));

          for (var i = 0; i < obj.data.length; i++) {
            var record2 = obj.data[i];
            record2.ITEM_CODE = me.rTopRecord.get('MATERIAL_CODE');
            record2.KEY_CODE =
              me.rRecord.get('CHILD_CODE') +
              '/' +
              targetRecord.get('MATERIAL_CODE');
            record2.COL_SEQ = 0;
            record2.VIEW_SEQ = 0;
            record2.BOM_LEVEL =
              Number(targetRecord.get('BOM_LEVEL')) + Number(record2.BOM_LEVEL);
            record2.NEED_QUNTINITY =
              Number(record2.NEED_QUNTINITY) > 0
                ? Number(record2.NEED_QUNTINITY)
                : 1;
            arrays.push(record2);
          }

          store.insert(me.rSelect, arrays);

          grid.getView().refresh();

          if (overapCheck) {
            Ext.Msg.alert(
              '알림',
              '중복된 품목<span style="font-weight:bold;">[' +
                overapMaterial +
                ']</span>이 있어서 자동으로 제외되었습니다.',
            );
            return;
          }
        }
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '구성품 정보를 가져오는중에 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        );
        return;
      },
    });
  },
  onItemContextMenu: function (view, record, item, i, e) {
    var me = this;

    e.preventDefault();

    var menu = view.myMenu,
      store = view.getStore(),
      menuItems = [];

    menu = false;

    if (!menu) {
      menu = view.myMenu = Ext.widget('menu', {
        //            	plain: true,
        items: [
          {
            text: '하위구성품 추가',
            //                		glyph: 'far fa-plus-square',
            iconCls: 'far fa-plus-square',
            handler: function () {
              me.onMenu_AddItem(view);
            },
          },
          {
            text: '하위구성품 삭제',
            //	                    glyph: 'far fa-minus-square',
            iconCls: 'far fa-minus-square',
            disabled: false,
            handler: function () {
              me.onMenu_RemoveItem(view);
            },
          },
          {
            text: '선택행 품목 변경',
            iconCls: 'fa fa-exchange-alt',
            handler: function () {
              me.onChange_BOM(view);
            },
          },
          {
            text: '구성품순서 변경',
            iconCls: 'fa fa-sort',
            handler: function () {
              var grid = me.getView().down('#grid_BOM');
              var rowIndex = grid.getStore().indexOf(record);
              var checked = true;
              record.set('SELECT', true);
              me.onCheckChange_BOM(grid, rowIndex, checked, record);
            },
          },
        ],
      });
    }

    menu.showAt(e.getXY());
  },

  onMenu_AddItem: function (view) {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.AddMaterial');
      win.getController().pCtrl = me;
      win.getController().pLocation = view.ownerGrid;
      win.getController().pSingleFlag = false;
      win.getController().pParam1 = '';

      //            win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
      //            win.getController().pCtrl = me;
      //            win.getController().pLocation = view.ownerGrid;
      //            win.getController().pOverapFlag = false;
      //            win.getController().pParam1 = '';
      //            win.getController().pParam2 = '';
      //            win.getController().onView();
    }
    win.show();
    // win.getController().onView_StoreMaterial();
  },

  onMenu_RemoveItem: function (view) {
    var me = this;

    var grid = view.ownerGrid;
    var store = grid.getStore();

    Ext.MessageBox.show({
      title: '알림',
      msg: '선택행 포함 하위구성품을 모두 삭제하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          var records = [];
          for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (me.rSelect == i) {
              record.set('OPMAN_CODE', gUserId);
              record.set('IUD', 'D');
              records.push(record);
            }

            if (me.rSelect < i) {
              if (me.rRecord.get('BOM_LEVEL') >= record.get('BOM_LEVEL')) {
                break;
              }
              record.set('OPMAN_CODE', gUserId);
              record.set('IUD', 'D');
              records.push(record);
            }
          }
          store.remove(records);

          //					me.onReg();
          //					store.sync({
          //						success: function() {
          //							Ext.Msg.alert('알림', '삭제 하였습니다.');
          //						}
          //					});
        }
      },
    });
  },

  onChange_BOM: function (view) {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.AddMaterial');
      win.getController().pCtrl = me;
      win.getController().pLocation = view.ownerGrid;
      win.getController().pSingleFlag = true;
      win.getController().pParam1 = '';
      win.getController().pBomFlag = true;
    }
    win.show();
  },

  onExcel: function () {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '표준 BOM',
        fileName: '표준 BOM.xlsx',
        includeSummary: true,
      });
    }
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Move_WCO505_VW': {
        // 역전개로 이동
        me.onBtn_Move_WCO505_VW(btn);
        break;
      }
      case 'btn_Change_WCO505_VW': {
        // BOM 순서 변경
        me.onBtn_Change_WCO505_VW(btn);
        break;
      }
      case 'btn_ViewGrid': {
        // 표준BOM 그리드보기
        me.onBtn_ViewGrid(btn);
        break;
      }
      case 'btn_ViewTree': {
        // 표준BOM 트리보기
        me.onBtn_ViewTree(btn);
        break;
      }
      case 'btn_Savechange': {
        // Tap2
        me.onSavechange(btn);
        break;
      }
      case 'btn_CopyMaterial': {
        // BOM복사
        me.onBtn_CopyMaterial(btn);
        break;
      }
      case 'btn_ExcelUpload': {
        var me = this;
        var grid = me.getView().down('#grid_BOM');
        var store = grid.getStore();
        if (store.data.length > 1) {
          Ext.MessageBox.show({
            title: '알림',
            msg: '업로드 후 저장할경우 기존 데이터는 삭제됩니다.',
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            buttonText: {
              yes: '예(Y)',
              no: '아니요(N)',
            },
            fn: function (btn) {
              if (btn == 'yes') {
                me.onBtnExcel(btn);
              }
            },
          });
        } else {
          Ext.MessageBox.show({
            title: '알림',
            msg: '레벨 1부터 작성해주시기 바랍니다.',
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            buttonText: {
              yes: '예(Y)',
              no: '아니요(N)',
            },
            fn: function (btn) {
              if (btn == 'yes') {
                me.onBtnExcel(btn);
              }
            },
          });
        }

        break;
      }
      case 'btn_ExcelUploadReg': {
        var grid = me.getView().down('#grid_BOM');
        var store = grid.getStore();
        if (store.data.length > 1) {
          Ext.MessageBox.show({
            title: '알림',
            msg: '업로드 후 저장할경우 기존 데이터는 삭제됩니다.',
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            buttonText: {
              yes: '예(Y)',
              no: '아니요(N)',
            },
            fn: function (btn) {
              if (btn == 'yes') {
                me.onBtnExcelUploadReg(btn);
              }
            },
          });
        } else {
          me.onBtnExcelUploadReg(btn);
        }
        break;
      }
    }
  },

  onDelete_Row: function (grid, rowIndex) {
    var me = this;
    grid.getSelectionModel().select(rowIndex);

    var store = me.getViewModel().getStore('gridStore_BOM_Tap2');
    var sm = me
      .getView()
      .down('#grid_02')
      .getSelectionModel()
      .getSelection()[0];

    var record = grid.getSelectionModel().getSelection()[0];
    if (!record) {
      Ext.Msg.alert('알림', '삭제할 세부내역을 선택하세요.');
      return;
    }

    Ext.MessageBox.show({
      title: '알림',
      msg: '삭제 하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          var store = grid.getStore();
          record.set(
            'MATERIAL_CODE',
            me.getView().down('#tf_Material_code').getValue(),
          );
          record.set('COL_SEQ', sm.get('COL_SEQ'));
          record.set('IUD', 'D');
          store.remove(record);
          store.sync({
            params: {
              IUD: 'D',
            },
            success: function () {
              showToast('알림', '삭제가 완료 되었습니다.');
              return;
            },
            callback: function () {
              store.reload();
              return;
            },
          });
        }
      },
    });
  },

  onSavechange: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = me.getViewModel().getStore('gridStore_BOM_Tap2');
    var sm = me
      .getView()
      .down('#grid_02')
      .getSelectionModel()
      .getSelection()[0];
    Ext.MessageBox.show({
      title: '알림',
      msg: '저장 하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          var myObj = {
            MATERIAL_CODE: me.getView().down('#tf_Material_code').getValue(),
            COL_SEQ: sm ? sm.get('COL_SEQ') : 0,
            CHANGE_DATE: sm
              ? Ext.util.Format.date(sm.get('CHANGE_DATE'), 'Ymd')
              : Ext.util.Format.date(
                  me.getView().down('#dtFromdate').getValue(),
                  'Ymd',
                ),
            BIGO: sm
              ? sm.get('BIGO')
              : me.getView().down('#tf_bigo').getValue(),
            FORM_NAME: 'BOM 등록',
            OPMAN_CODE: gUserId,
            IUD: 'IU',
          };

          Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_03_IUD',
            method: 'POST',
            params: {
              data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
              showToast('알림', '저장하였습니다.');
              me.onView();
            },
            failure: function () {
              Ext.Msg.alert(
                '알림',
                '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
              );
            },
          });
        }
      },
    });
  },

  onBtn_CopyMaterial: function (btn) {
    var me = this;

    var win;
    if (!win) {
      //            win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
      //            win.getController().pCtrl = me;
      //            win.getController().pLocation = btn;
      //            win.getController().pSingleFlag = '1';
      //            win.getController().pParam1 = '';
      //            win.getController().pParam2 = '';
      //            win.getController().pParam5 = true;
      //            win.down('#grid_Material').columnManager.getHeaderByDataIndex('SELECT').setHidden(true);
      //            win.down('#panel_BtnAll').setHidden(true);
      //            win.down('#grid_SelectMaterial').setHidden(true);
      //            win.getController().onView();

      const win = Ext.create('iPlusERP.view.common.window.AddMaterial');
      win.getController().pCtrl = me;
      win.getController().pLocation = btn;
      win.getController().pSingleFlag = true;
      win.getController().pParam1 = '';
      win.show();
    }
  },

  onSet_Material_View: function (record) {
    var me = this;

    me.rTopRecord = record;

    var form = me.getView().down('#form_BOM').getForm();
    form.loadRecord(record);

    me.onView();

    me.getView().down('#tf_Search2').setValue(record.get('MATERIAL_CODE'));
    me.getView().down('#tf_Search3').setValue(record.get('MATERIAL_CODE'));
  },

  onBtn_Move_WCO505_VW: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert('알림', 'BOM구성품을 선택하세요.');
      return;
    }

    var store = me.getViewModel().getStore('gridStore_BOM');
    if (
      store.getModifiedRecords().length > 0 ||
      store.getRemovedRecords().length > 0
    ) {
      Ext.Msg.alert(
        '알림',
        '표준BOM 변경 내용을 먼저 저장한 후 역전개 반영을 진행하세요.',
      );
      return;
    }

    me.onSetMove_WCO505(me.rRecord); // 표준BOM등록으로 이동
  },

  onBtn_Change_WCO505_VW: function (btn) {
    var me = this;

    if (!me.rChkRecord) {
      Ext.Msg.alert('알림', 'BOM구성품을 선택하세요.');
      return;
    }

    const store = me.getViewModel().getStore('gridStore_BOM');
    const items = [];

    store.each(function (record, index) {
      const cpRecord = record.copy(null);

      // 팝업창에는 체크된 상위 BOM레벨만 보여준다
      if (
        me.rChkRecord.get('BOM_LEVEL') == cpRecord.get('BOM_LEVEL') &&
        me.rChkRecord.get('KEY_CODE').split('/')[0] ==
          cpRecord.get('KEY_CODE').split('/')[0]
      ) {
        // 키가 같을 경우 회색처리
        if (me.rChkRecord.get('KEY_CODE') == cpRecord.get('KEY_CODE')) {
          cpRecord.set('SELF_FLAG', '1');
        }
        items.push(cpRecord);
      }
    });

    // const cpIndex = store.indexOf(me.rChkRecord);

    // for (var i = 0; i < store.getCount(); i++) {
    //     const cpRecord = store.getAt(i).copy(null);

    //     if (cpIndex <= i) {
    //         // 팝업창에는 체크된 상위 BOM레벨만 보여준다
    //         if (me.rChkRecord.get('BOM_LEVEL') == cpRecord.get('BOM_LEVEL') && me.rChkRecord.get('KEY_CODE').split('/')[0] == cpRecord.get('KEY_CODE').split('/')[0]) {
    //             // 키가 같을 경우 회색처리
    //             if (me.rChkRecord.get('KEY_CODE') == cpRecord.get('KEY_CODE')) {
    //                 cpRecord.set('SELF_FLAG', '1');
    //             }
    //             items.push(cpRecord);
    //         } else {
    //             break;
    //         }
    //     }
    // }

    const emptyStore = Ext.create('Ext.data.Store', {});
    emptyStore.removeAll();
    emptyStore.add(items);

    let selRecord = false;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('BOM순서 변경'),
      width: '30%',
      height: '60%',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      bodyPadding: 5,
      items: [
        {
          xtype: 'grid',
          flex: 1,
          store: emptyStore,
          viewConfig: {
            emptyText:
              window.localStorage.getItem('lang') == 'ko_KR'
                ? '<center>데이터가 없습니다.</center>'
                : '<center>No Data</center>',
            stripeRows: false,
            enableTextSelection: false,
            getRowClass: function (record) {
              return record.get('SELF_FLAG') == '1' ? 'backgroudChange' : '';
            },
            plugins: [
              {
                ptype: 'gridviewdragdrop',
              },
            ],
            listeners: {
              beforedrop: function (
                node,
                data,
                overModel,
                dropPosition,
                dropHandlers,
              ) {
                dropHandlers.wait = true;

                // 메인에서 체크된 BOM만 이동할 수 있다.
                if (data.records[0].get('SELF_FLAG') != '1') {
                  dropHandlers.cancelDrop();
                } else {
                  selRecord = data.records[0];
                  dropHandlers.processDrop();
                }
              },
              drop: function (
                node,
                data,
                overModel,
                dropPosition,
                dropHandlers,
              ) {
                selRecord = data.records[0];
              },
            },
          },
          tbar: [
            {
              xtype: 'displayfield',
              value:
                '<i class="fas fa-info-circle"></i> ' +
                replaceLocale(
                  '메인화면에서 선택한 BOM(<span style="font-weight:bold;">배경회색표시</span>)만 이동할 수 있습니다.',
                ),
              fieldStyle: 'color:red',
              margin: '0 0 -4 0',
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              xtype: 'gridcolumn',
              align: 'center',
              dataIndex: 'BOM_LEVEL',
              text: replaceLocale('레벨'),
              width: 50,
              renderer: function (value, meta, record) {
                meta.tdStyle = 'font-weight:bold;';
                return value;
              },
            },
            {
              xtype: 'gridcolumn',
              align: 'center',
              width: 80,
              dataIndex: 'MATERIAL_FLAG_NAME',
              text: replaceLocale('품목') + '</br>' + replaceLocale('계정'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'CHILD_CODE',
              text: replaceLocale('품목코드'),
              align: 'center',
              width: gColdWidth_MaterialCode,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_NAME',
              text: replaceLocale('품목명'),
              flex: 1,
            },
          ],
        },
      ],
      bbar: {
        ui: 'footer',
        items: [
          '->',
          {
            xtype: 'button',
            text: replaceLocale('적용'),
            ui: 'default-small',
            listeners: {
              click: function (btn) {
                if (!selRecord) {
                  Ext.Msg.alert(
                    replaceLocale(TITLE_INFO),
                    replaceLocale(MESSAGE_CHECK_STORE),
                  );
                  return;
                }

                const findRecord = emptyStore.findRecord(
                  'KEY_CODE',
                  selRecord.get('KEY_CODE'),
                );
                const searchIndex = emptyStore.indexOf(findRecord);

                let searchRecord = null;

                if (searchIndex === -1) {
                  // KEY_CODE를 가진 레코드가 없을 때 예외 처리
                  Ext.Msg.alert('Error', '이동된 레코드를 찾을 수 없습니다.');
                  return;
                }

                if (searchIndex === 0) {
                  // 첫 번째 요소일 때, 후속 레코드
                  if (emptyStore.getCount() > 1) {
                    searchRecord = emptyStore.getAt(searchIndex + 1);
                    me.onSetChangeTop(searchRecord);
                  } else {
                    Ext.Msg.alert('알림', '더 이상 이동할 레코드가 없습니다.');
                    return;
                  }
                } else {
                  // 그 외는 전의 레코드
                  searchRecord = emptyStore.getAt(searchIndex - 1);
                  console.log('이동할 레코드:', searchRecord);
                  me.onSetChangeBom(searchRecord);
                }

                win.close();
              },
            },
          },
          {
            xtype: 'button',
            text: replaceLocale('닫기'),
            ui: 'btnCls_other5',
            listeners: {
              click: function (btn) {
                btn.up('window').close();
              },
            },
          },
        ],
      },
    });
    win.show();
  },
  onSetChangeTop: function (sRecord) {
    var me = this;
    const store = me.getViewModel().getStore('gridStore_BOM');

    // 이동할 대상의 레코드를 찾는다
    const findRecord = store.findRecord('KEY_CODE', sRecord.get('KEY_CODE'));
    let indexOf = store.indexOf(findRecord);

    let items = [];
    store.each(function (record, idx) {
      if (record.get('SELECT')) {
        items.push(record);
      }
    });

    // 대상 레코드의 BOM_LEVEL이 같은 레코드들 중에서 최상단 위치를 찾는다
    let tIndex = 0; // 최상단에 넣을 위치

    for (let i = 0; i < store.getCount(); i++) {
      const cuRecord = store.getAt(i);
      if (
        cuRecord.get('PARENT_CODE') === findRecord.get('PARENT_CODE') &&
        cuRecord.get('BOM_LEVEL') === findRecord.get('BOM_LEVEL')
      ) {
        tIndex = i;
        break; // BOM_LEVEL이 같은 첫 번째 레코드를 찾아 해당 인덱스를 설정
      }
    }

    let targetIndex = tIndex;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const itemBOMLevel = item.get('BOM_LEVEL');
      const findBOMLevel = findRecord.get('BOM_LEVEL');

      // 하위 품목이 상위 품목을 벗어나지 않도록 BOM_LEVEL 비교
      if (itemBOMLevel > findBOMLevel) {
        // 하위 품목이 상위 품목을 벗어나지 않도록 한계 체크
        while (
          targetIndex < store.getCount() &&
          store.getAt(targetIndex).get('BOM_LEVEL') >= itemBOMLevel &&
          store.getAt(targetIndex).get('PARENT_CODE') ===
            findRecord.get('PARENT_CODE')
        ) {
          targetIndex++; // 상위 품목을 벗어나지 않도록 targetIndex 이동
        }
      }
    }

    store.insert(targetIndex, items);
    // store.each(function (record, idx) {
    //     record.set('VIEW_SEQ', idx + 1);
    //     record.set('OPMAN_CODE', gUserId);
    // });
  },

  onSetChangeBom: function (sRecord) {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_BOM');

    // 1. 선택된(SELECT) 레코드들을 items에 담는다
    let items = [];
    store.each(function (record) {
      if (record.get('SELECT')) {
        items.push(record);
      }
    });

    // 2. 기준 레코드(findRecord)를 찾는다
    const findRecord = store.findRecord('KEY_CODE', sRecord.get('KEY_CODE')); // 혹은 별도 기준
    if (!findRecord) {
      Ext.Msg.alert('오류', '기준 레코드를 찾을 수 없습니다.');
      return;
    }

    const baseIndex = store.indexOf(findRecord);
    const baseLevel = Number(findRecord.get('BOM_LEVEL'));

    // 3. 하위 BOM들 다음 인덱스 찾기
    let insertIndex = store.getCount(); // 기본: 맨 끝에 넣기
    for (let i = baseIndex + 1; i < store.getCount(); i++) {
      const rec = store.getAt(i);
      if (Number(rec.get('BOM_LEVEL')) <= baseLevel) {
        insertIndex = i;
        break;
      }
    }

    // 4. 기존 위치에서 items를 제거 (중복 방지)
    // items.forEach((item) => {
    //   store.remove(item);
    // });

    // 5. 하위 BOM들 다음에 insert
    store.insert(insertIndex, items);
  },

  onSetMove_WCO505: function (record) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');
    onCreateTap('WCO505_VW', ' 표준BOM 역전개');
    tabPanel.getActiveTab().getController().onSet_Material_View(record);
  },

  onBtn_ViewGrid: function (btn) {
    var me = this;

    if (btn.pressed) {
      me.getView().down('#tf_Search2').setHidden(false);
      me.getView().down('#tf_Search3').setHidden(true);
      me.getView().down('#grid_BOM').setHidden(false);
      me.getView().down('#tree_BOM').setHidden(true);
    }
  },

  onBtn_ViewTree: function (btn) {
    var me = this;

    if (btn.pressed) {
      me.getView().down('#tf_Search2').setHidden(true);
      me.getView().down('#tf_Search3').setHidden(false);
      me.getView().down('#grid_BOM').setHidden(true);
      me.getView().down('#tree_BOM').setHidden(false);
    }
  },

  onSearchMaterial: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = true;
    win.getController().pParam1 = '';
    win.show();
  },

  onSetSingleMaterial: function (location, record) {
    var me = this;

    if (location.xtype == 'button') {
      me.onSet_Material_Copy(location, record);
    } else {
      me.onSet_Material_View(record);
    }
  },

  onSet_Material_Copy: function (btn, record) {
    var me = this;

    if (!me.rTopRecord) {
      showToast('알림', '품목이 선택되지 않았습니다.');
      return;
    }
    me.onNew();

    var grid = me.getView().down('#grid_BOM');
    var store = me.getViewModel().getStore('gridStore_BOM');

    var arrays = [];
    var parentMaterialCode = me.rTopRecord.get('MATERIAL_CODE');
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_LIST',
      params: {
        MATERIAL_CODE: record.get('MATERIAL_CODE'),
        ALTER_MATERIAL_CODE: record.get('MATERIAL_CODE'),
      },
      async: false,
      success: function (response) {
        var obj = JSON.parse(response.responseText);

        for (var i = 0; i < obj.data.length; i++) {
          var record = obj.data[i];
          var bomLevel = Number(record.BOM_LEVEL);
          record.ITEM_CODE = me.rTopRecord.get('MATERIAL_CODE');
          record.PARENT_CODE =
            bomLevel === 1 ? parentMaterialCode : record.PARENT_CODE;
          record.KEY_CODE =
            me.rTopRecord.get('MATERIAL_CODE') + '/' + record.MATERIAL_CODE;
          record.COL_SEQ = 0;
          record.VIEW_SEQ = 0;
          record.BOM_LEVEL = bomLevel;
          record.NEED_QUNTINITY =
            Number(record.NEED_QUNTINITY) > 0
              ? Number(record.NEED_QUNTINITY)
              : 1;
          arrays.push(record);
        }

        store.add(arrays);
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '구성품 정보를 가져오는중에 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        );
        return;
      },
    });
  },

  onSet_Material_View: function (record) {
    var me = this;

    me.rTopRecord = record.copy(null);

    var form = me.getView().down('#form_BOM').getForm();
    form.loadRecord(me.rTopRecord);

    me.onView();
  },

  onSet_Material: function (location, cStore) {
    var me = this;
    var grid = location;
    var store = grid.getStore();

    var arrays = [],
      cnt = cStore.getCount(),
      overapCheck = false,
      overapMaterial = [];
    cStore.each(function (record, index) {
      var isThare = false;
      var materialCode = me.normalizeBomCode(record.get('MATERIAL_CODE'));
      var childCode = me.normalizeBomCode(me.rRecord.get('CHILD_CODE'));

      if (
        materialCode === childCode ||
        me.isBomAncestorMaterial(store, me.rRecord, materialCode) ||
        me.hasBomDuplicateInParentLevel(
          store,
          childCode,
          Number(me.rRecord.get('BOM_LEVEL')) + 1,
          materialCode,
        )
      ) {
        isThare = true;
        overapCheck = true;
        overapMaterial.push(record.get('MATERIAL_NAME'));
      }

      if (!isThare) {
        Ext.Ajax.request({
          url: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_LIST',
          params: {
            MATERIAL_CODE: record.get('MATERIAL_CODE'),
          },
          async: false,
          success: function (response) {
            var obj = response.responseText
              ? Ext.JSON.decode(response.responseText)
              : response.responseJson;
            var dataList = obj && obj.data ? obj.data : obj;

            isThare = false;

            if (dataList && dataList.length > 0) {
              for (var i = 0; i < dataList.length; i++) {
                var record2 = dataList[i];

                if (me.rRecord.get('CHILD_CODE') == record2.CHILD_CODE) {
                  isThare = true;
                  overapCheck = true;
                }
              }
            }

            if (!isThare) {
              record.set('ITEM_CODE', me.rTopRecord.get('MATERIAL_CODE'));
              record.set('PARENT_CODE', me.rRecord.get('CHILD_CODE'));
              record.set('CHILD_CODE', record.get('MATERIAL_CODE'));
              record.set(
                'KEY_CODE',
                me.rRecord.get('CHILD_CODE') +
                  '/' +
                  record.get('MATERIAL_CODE'),
              );
              record.set('COL_SEQ', 0);
              record.set('CHILD_CNT', dataList ? dataList.length : 0);
              record.set('BOM_LEVEL', Number(me.rRecord.get('BOM_LEVEL')) + 1);
              record.set('NEED_QUNTINITY', 1);
              arrays.push(record.copy(null));

              for (var j = 0; j < (dataList ? dataList.length : 0); j++) {
                var childRecord = Ext.apply({}, dataList[j]);

                childRecord.ITEM_CODE = me.rTopRecord.get('MATERIAL_CODE');
                childRecord.KEY_CODE =
                  me.rRecord.get('CHILD_CODE') +
                  '/' +
                  record.get('MATERIAL_CODE');
                childRecord.COL_SEQ = 0;
                childRecord.VIEW_SEQ = 0;
                childRecord.BOM_LEVEL =
                  Number(record.get('BOM_LEVEL')) +
                  Number(childRecord.BOM_LEVEL);
                childRecord.NEED_QUNTINITY =
                  Number(childRecord.NEED_QUNTINITY) > 0
                    ? Number(childRecord.NEED_QUNTINITY)
                    : 1;
                arrays.push(childRecord);
              }
            }
          },
          failure: function () {
            Ext.Msg.alert(
              '알림',
              '구성품 정보를 가져오는중에 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
            );
            return;
          },
        });
      }
    });

    if (me.rRecord.get('OWNER_ITEM_FLAG') == '1') {
      store.add(arrays);
    } else {
      store.insert(me.rSelect + 1, arrays);
    }

    grid.getView().refresh();

    if (overapCheck) {
      Ext.Msg.alert(
        '알림',
        '중복된 품목<span style="font-weight:bold;">[' +
          overapMaterial +
          ']</span>이 있어서 자동으로 제외되었습니다.',
      );
      return;
    }
  },

  onSet_Material_Excel: function () {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = grid.getStore();
    if (store.data.length > 1) {
      for (var i = 0; i < store.getCount(); i++) {
        var record = store.getAt(i);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');
      }

      store.sync({
        success: function () {
          //				    		me.onView();
        },
        callback: function () {
          return;
        },
      });
    }
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
  },

  onItemDblClick: function (dv, record, item, index, e) {
    var me = this;

    if (record.get('CHILD_CNT') > 0) {
      me.onSetMove_WCO503(record.copy(null)); // 표준BOM등록으로 이동
    }
  },

  onSetMove_WCO503: function (record) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');

    onCreateTap('WCO503_VIEW01', '표준BOM 보기', '');

    tabPanel
      .getActiveTab()
      .down('#cp_Depth')
      .setHtml(
        '<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i><li>기준정보</li><li>표준BOM 보기</li></ul>',
      );
    tabPanel.getActiveTab().getController().onSet_Material_View(record);
  },

  onView: function () {
    var me = this;

    if (!me.rTopRecord) {
      Ext.Msg.alert('알림', '제품을 선택하세요.');
      return;
    }

    var tabpanel = me.getView().down('#tabpanel_Main');
    if (tabpanel.getActiveTab().getItemId() == 'grid_BOM2') {
      me.onView_Grid2();
    } else {
      me.onView_Tree();
      me.onView_Grid();
    }
  },

  onView_Tree: function () {
    var me = this;

    var grid = me.getView().down('#tree_BOM');

    var store = Ext.create('Ext.data.TreeStore', {
      fields: [
        {
          name: 'INSPECTFLAG',
          type: 'bool',
        },
        {
          name: 'LOT_FLAG',
          type: 'bool',
        },
        {
          name: 'SAFE_INVOICE_CALL_FLAG',
          type: 'bool',
        },
        {
          name: 'NOT_PUR_FLAG',
          type: 'bool',
        },
        {
          name: 'NOT_PUR_PLAN_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'NOT_PUR_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'REG_TIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'DELETE_FLAG',
          type: 'bool',
        },
        {
          name: 'VIEW_SEQ',
          type: 'int',
        },
        {
          name: 'BOM_LEVEL',
          type: 'int',
        },
        {
          name: 'NEED_QUNTINITY',
          type: 'float',
        },
      ],
      root: {
        CHILD_CODE: me.rTopRecord.get('MATERIAL_CODE'),
        MATERIAL_NAME: me.rTopRecord.get('MATERIAL_NAME'),
        MATERIAL_FLAG_NAME: me.rTopRecord.get('MATERIAL_FLAG_NAME'),
        MATERIAL_SPEC: me.rTopRecord.get('MATERIAL_SPEC'),
        MANUFACTORY: me.rTopRecord.get('MANUFACTORY'),
        PART_NO: me.rTopRecord.get('PART_NO'),
        NEED_QUNTINITY: me.rTopRecord.get('NEED_QUANTINITY')
          ? me.rTopRecord.get('NEED_QUANTINITY')
          : 1,
        BIGO: me.rTopRecord.get('BIGO'),
        LEAD_TIME: me.rTopRecord.get('LEAD_TIME'),
        SAFE_INVOICE: me.rTopRecord.get('SAFE_INVOICE'),
        INSPECTFLAG: me.rTopRecord.get('INSPECTFLAG'),
        NOT_PUR_PLAN_DATE: me.rTopRecord.get('NOT_PUR_PLAN_DATE'),
        REG_MAN_NAME: me.rTopRecord.get('REG_MAN_NAME'),
        REG_TIME: me.rTopRecord.get('REG_TIME'),
        DELETE_FLAG: me.rTopRecord.get('DELETE_FLAG'),
        OWNER_ITEM_FLAG: '1',
        expanded: false,
      },
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_02_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'children',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
      },
    });

    grid.setStore(store);

    store.load({
      params: {
        MATERIAL_CODE: me.rTopRecord.get('MATERIAL_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
          grid.getRootNode().expand(true);
        }
      },
    });
  },

  onView_Grid: function () {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = me.getViewModel().getStore('gridStore_BOM');

    store.load({
      params: {
        MATERIAL_CODE: me.rTopRecord.get('MATERIAL_CODE'),
        ALTER_MATERIAL_CODE: me.getView().down('#tf_Material_code').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          me.rTopRecord.set(
            'KEY_CODE',
            me.rTopRecord.get('MATERIAL_CODE') +
              '/' +
              me.rTopRecord.get('MATERIAL_CODE'),
          );
          me.rTopRecord.set('ITEM_CODE', me.rTopRecord.get('MATERIAL_CODE'));
          me.rTopRecord.set('COL_SEQ', 0);
          me.rTopRecord.set('PARENT_CODE', me.rTopRecord.get('MATERIAL_CODE'));
          me.rTopRecord.set('CHILD_CODE', me.rTopRecord.get('MATERIAL_CODE'));
          me.rTopRecord.set('OWNER_ITEM_FLAG', '1');
          me.rTopRecord.set('BOM_LEVEL', 0);
          me.rTopRecord.set('CHILD_CNT', 0);
          me.rTopRecord.set('DELETE_FLAG', false);
          me.rTopRecord.set('NEED_QUNTINITY', 1);
          me.rTopRecord.set('REG_TIME', '');
          me.rTopRecord.set('LEAD_TIME', '');
          me.rTopRecord.set('NOT_PUR_PLAN_DATE', '');

          store.insert(0, me.rTopRecord);

          store.commitChanges();

          // grid.getView().refresh();
        }
      },
    });
  },
  onView_Grid2: function () {
    var me = this;

    var grid = me.getView().down('#grid_BOM2');
    var store = me.getViewModel().getStore('gridStore_BOM_Tap2');
    store.load({
      params: {
        MATERIAL_CODE: me.getView().down('#tf_Material_code').getValue(),
        DATE: Ext.util.Format.date(
          me.getView().down('#dtFromdate').getValue(),
          'Ymd',
        ),
      },
      callback: function (records, op, success) {
        if (success) {
          me.getView().down('#tf_bigo').setValue('');
        }
      },
    });
  },

  onNew: function () {
    var me = this;

    if (!me.rTopRecord) {
      return;
    }
    var store = me.getViewModel().getStore('gridStore_BOM');

    var records = [];
    store.each(function (record) {
      record.set('OPMAN_CODE', gUserId);
      record.set('IUD', 'D');
      records.push(record);
    });
    store.remove(records);

    me.rTopRecord.set(
      'KEY_CODE',
      me.rTopRecord.get('MATERIAL_CODE') +
        '/' +
        me.rTopRecord.get('MATERIAL_CODE'),
    );
    me.rTopRecord.set('ITEM_CODE', me.rTopRecord.get('MATERIAL_CODE'));
    me.rTopRecord.set('COL_SEQ', 0);
    me.rTopRecord.set('PARENT_CODE', me.rTopRecord.get('MATERIAL_CODE'));
    me.rTopRecord.set('CHILD_CODE', me.rTopRecord.get('MATERIAL_CODE'));
    me.rTopRecord.set('OWNER_ITEM_FLAG', '1');
    me.rTopRecord.set('BOM_LEVEL', 0);
    me.rTopRecord.set('CHILD_CNT', 0);
    me.rTopRecord.set('DELETE_FLAG', false);
    me.rTopRecord.set('NEED_QUNTINITY', 1);

    store.insert(0, me.rTopRecord);

    // store.commitChanges();
  },

  onReg2: function (grid) {
    var me = this;

    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (i > 0) {
        record.set('VIEW_SEQ', i);
      }
      //			record.set('VIEW_SEQ', i+1);

      if (record.dirty) {
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', record.get('IUD') == 'D' ? 'D' : 'IU');
      }
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        me.onView();
      },
      callback: function () {},
    });
  },
  /**************************
   * 저장한다.
   ***************************/
  onReg: function () {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = grid.getStore();

    //그리드 유효성체크
    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      var bomLevel = Number(record.get('BOM_LEVEL'));

      if (i > 0) {
        record.set('VIEW_SEQ', i + 1);
      }
      if (bomLevel === 1) {
        var materialCode = me.getView().down('#tf_Material_code').getValue();
        record.set('ITEM_CODE', materialCode);
        record.set('PARENT_CODE', materialCode);
      }
      if (record.dirty) {
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', record.get('IUD') == 'D' ? 'D' : 'IU');
      }
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        me.onView();
      },
      callback: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onChange: function (field, value) {
    var me = this;

    switch (field.itemId) {
      case 'tf_Search2': {
        var grid = me.getView().down('#grid_BOM');
        grid.getView().refresh();
        break;
      }
      case 'dtFromdate': {
        // tab2
        var grid = me.getView().down('#grid_02');
        me.onView();
        break;
      }
      case 'tf_Search3': {
        var grid = me.getView().down('#tree_BOM');
        grid.getView().refresh();
        break;
      }
    }
  },

  onRenderer_Search: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down('#tf_Search2').getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  onRenderer_Search2: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down('#tf_Search3').getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    if (!search) {
      return subject;
    }
    // 정규표현식 특수문자 이스케이프
    var escapedSearch = search.replace(/[-\/\\^$*+?()|[\]{}]/g, '\\$&');
    return subject.replace(
      new RegExp('(' + escapedSearch + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>",
    );
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue('');
  },

  onCheckChange_BOM: function (grid, rowIndex, checked, record, e, eOpts) {
    var me = this;

    me.rChkRecord = record;

    const store = grid.getStore();

    store.each(function (sRecord, idx) {
      if (rowIndex != idx) {
        sRecord.set('SELECT', false);
      }
    });

    for (var i = 0; i < store.getCount(); i++) {
      const sRecord = store.getAt(i);

      if (rowIndex < i) {
        if (
          Number(sRecord.get('BOM_LEVEL')) > Number(record.get('BOM_LEVEL'))
        ) {
          sRecord.set('SELECT', checked);
        } else {
          break;
        }
      }
    }
    me.onBtn_Change_WCO505_VW();
  },

  onRenderer_BOM_FLAG: function (value, meta, record) {
    var me = this;

    const store = this.getViewModel().getStore('cboStore_BOM_FLAG');
    if (value) {
      var findRecord = store.findRecord(
        'CODE_ID',
        value,
        0,
        false,
        false,
        true,
      );
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },
});
