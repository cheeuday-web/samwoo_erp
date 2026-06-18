Ext.define('iPlusERP.controller.GW.WGW300.FrmBP602_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmBP602',

  rRecord: false,

  init: function () {
    this.control({
      FrmBP602: {
        show: 'onView',
      },
      'FrmBP602 grid': {
        cellclick: 'onCellClick_Comment',
      },
    });
  },

  onKeyUp_Search: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onView: function () {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    var store = this.getViewModel().getStore('gridStore_IssueList');
    store.load({
      params: {
        ISSUE_NO: me.rRecord.get('ISSUE_NO'),
        SEARCH_NAME: me.getView().down('#searchField').value,
        DATE1: Ext.util.Format.date(
          me.getView().down('#df_Start').value,
          'Ymd'
        ),
        DATE2: Ext.util.Format.date(me.getView().down('#df_End').value, 'Ymd'),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, operation, success) {},
    });
  },

  onCmdWrite: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('게시판을 선택하세요.')
      );
      return;
    }

    const storeFile = me.getViewModel().getStore('gridStore_File');
    storeFile.removeAll();

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('게시글 작성'),
      width: '50%',
      height: '70%',
      bodyPadding: 5,
      resizable: false,
      items: [
        {
          xtype: 'form',
          flex: 1,
          // layout: {
          // 	type: 'vbox',
          // 	align: 'stretch'
          // },
          items: [
            {
              xtype: 'textfield',
              name: 'COMMENT_NO',
              labelSeparator: '',
              fieldLabel: replaceLocale('관리번호'),
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              xtype: 'textfield',
              name: 'COMMENT_TITLE',
              labelSeparator: '',
              fieldLabel: replaceLocale('제목'),
              width: '100%',
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              allowBlank: false,
            },
            {
              xtype: 'component',
              html: ['<div id="editorFrmBP602"></div>'],
              height: 460,
              listeners: {
                render: function () {
                  let locale = window.localStorage
                    .getItem('lang')
                    .substring(0, 2);
                  if (locale == 'zh') {
                    locale = 'zh_cn';
                  }

                  editorFrmBP602 = new FroalaEditor('#editorFrmBP602', {
                    key: Ext.manifest.froalaKey,
                    attribution: false,
                    charCounterCount: false,
                    // placeholderText: '소개를 입력하세요.',
                    height: 360,

                    fontFamily: {
                      '맑은 고딕': '맑은 고딕',
                      돋움: '돋움',
                      굴림: '굴림',
                      바탕: '바탕',
                      궁서: '궁서',
                      'Arial,Helvetica,sans-serif': 'Arial',
                      'Georgia,serif': 'Georgia',
                      'Impact,Charcoal,sans-serif': 'Impact',
                      'Tahoma,Geneva,sans-serif': 'Tahoma',
                      "'Times New Roman',Times,serif": 'Times New Roman',
                      'Verdana,Geneva,sans-serif': 'Verdana',
                    },

                    fontFamilySelection: true,
                    fontSizeSelection: true,

                    language: locale,

                    linkAlwaysBlank: true,

                    toolbarButtons: {
                      // Key represents the more button from the toolbar.
                      moreText: {
                        // List of buttons used in the  group.
                        buttons: [
                          'bold',
                          'italic',
                          'underline',
                          'fontFamily',
                          'fontSize',
                          'textColor',
                          'strikeThrough',
                          'backgroundColor',
                          'inlineClass',
                          'inlineStyle',
                          'clearFormatting',
                        ],

                        // Alignment of the group in the toolbar.
                        align: 'left',

                        // By default, 3 buttons are shown in the main toolbar. The rest of them are available when using the more button.
                        buttonsVisible: 6,
                      },

                      moreParagraph: {
                        buttons: [
                          'alignLeft',
                          'alignCenter',
                          'formatOLSimple',
                          'alignRight',
                          'alignJustify',
                          'formatOL',
                          'formatUL',
                          'paragraphFormat',
                          'paragraphStyle',
                          'lineHeight',
                          'outdent',
                          'indent',
                          'quote',
                        ],
                        align: 'left',
                        buttonsVisible: 3,
                      },

                      moreRich: {
                        buttons: [
                          'insertImage',
                          'insertLink',
                          'insertTable',
                          'emoticons',
                          'fontAwesome',
                          'specialCharacters',
                          'embedly',
                          'insertHR',
                        ],
                        align: 'left',
                        buttonsVisible: 1,
                      },

                      moreMisc: {
                        buttons: [
                          'undo',
                          'redo',
                          'fullscreen',
                          'print',
                          'spellChecker',
                          'selectAll',
                          'help',
                        ],
                        align: 'right',
                        buttonsVisible: 2,
                      },
                    },

                    imageDefaultWidth: 0,
                    imageDefaultAlign: 'left',
                    imageAddNewLine: true,

                    imageUploadURL:
                      Ext.manifest.api_url +
                      '/com/froala/examples/servlets/UploadImage',
                    imageUploadParams: {
                      returnUrl: Ext.manifest.froalaUrl + 'froalaImage/',
                      gubunCode: '01',
                    },
                    imageAllowedTypes: ['jpeg', 'jpg', 'png'],
                    imageMaxSize: 2 * 1024 * 1024,

                    fileUpload: false,
                    fileUploadURL:
                      Ext.manifest.api_url +
                      '/com/froala/examples/servlets/UploadFile',
                    fileUploadParams: {
                      returnUrl: Ext.manifest.froalaUrl + 'froalaFile/',
                      gubunCode: '02',
                    },
                    fileUploadMethod: 'POST',
                    fileMaxSize: 20 * 1024 * 1024,
                    fileAllowedTypes: [],
                  });
                },
              },
            },
            {
              xtype: 'form',
              itemId: 'formBoard',
              flex: 1,
              items: [
                {
                  xtype: 'gridpanel',
                  itemId: 'ATTACH_GRID',
                  title: replaceLocale('첨부파일'),
                  store: storeFile,
                  listeners: {
                    cellclick: function (
                      view,
                      td,
                      cellIndex,
                      record,
                      tr,
                      rowIndex,
                      e,
                      eOpts
                    ) {
                      var dataIndex =
                        view.getGridColumns()[cellIndex].dataIndex;
                      if (dataIndex == 'DOCU_NAME') {
                        if (
                          record.data.DOCU_CODE == '' ||
                          record.data.DOCU_NAME == '파일없음'
                        ) {
                          return;
                        }

                        var url =
                          Ext.manifest.api_url +
                          '/com/etc/jvFileDownload2?FileCode=' +
                          record.data.DOCU_CODE +
                          '&FileName=' +
                          encodeURIComponent(record.data.DOCU_NAME);

                        window.open(url, '_self');
                      }
                    },
                  },
                  tools: [
                    {
                      xtype: 'filefield',
                      name: 'uploadFile',
                      buttonText: replaceLocale('파일선택'),
                      width: 70,
                      buttonOnly: true,
                      hideLabel: true,
                      listeners: {
                        afterrender: function (fileObj) {
                          fileObj.fileInputEl.set({ multiple: 'multiple' });
                        },
                        change: function (field, e, value) {
                          const form = win.down('#formBoard').getForm();
                          let params =
                            '?SYS_ID=' +
                            gSysId +
                            '&OPMAN_CODE=' +
                            gUserId +
                            '&IUD=IU';
                          form.submit({
                            url:
                              Ext.manifest.api_url +
                              '/com/etc/jvFileUpload3' +
                              params,
                            waitMsg: replaceLocale('파일 업로드중..'),
                            success: function (action, response) {
                              var response = response.response;
                              var obj = response.responseText
                                ? Ext.JSON.decode(response.responseText)
                                : response.responseJson;
                              if (obj && obj.success == 'false') {
                                me.getView().getEl().unmask();
                                Ext.MessageBox.show({
                                  title: TITLE_ERROR,
                                  msg: obj.message,
                                  icon: Ext.MessageBox.ERROR,
                                  buttons: Ext.Msg.OK,
                                });
                                return;
                              }

                              storeFile.add(obj.data);
                              field.fileInputEl.set({ multiple: 'multiple' });
                            },
                            failure: function (fp, res) {
                              Ext.Msg.alert(
                                replaceLocale('알림'),
                                replaceLocale(
                                  '파일 업로드중에 문제가 발생했습니다.'
                                ) +
                                  '<br>' +
                                  replaceLocale(
                                    '계속 문제가 발생할 경우 관리자에게 문의하세요.'
                                  )
                              );
                              field.fileInputEl.set({ multiple: 'multiple' });
                            },
                          });
                        },
                      },
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                    },
                    {
                      text: replaceLocale('파일명'),
                      flex: 1,
                      dataIndex: 'DOCU_NAME',
                      renderer: function (value, meta, record) {
                        var FILE_EXT = record.get('FILE_EXT');
                        if (FILE_EXT == 'pdf') {
                          value =
                            '<i class="far fa-file-pdf" style="font-size:14px;"></i> ' +
                            value;
                        } else if (FILE_EXT == 'xlsx' || FILE_EXT == 'xls') {
                          value =
                            '<i class="far fa-file-excel" style="font-size:14px;"></i> ' +
                            value;
                        } else if (FILE_EXT == 'zip') {
                          value =
                            '<i class="far fa-file-archive" style="font-size:14px;"></i> ' +
                            value;
                        } else if (FILE_EXT == 'docx' || FILE_EXT == 'doc') {
                          value =
                            '<i class="far fa-file-word" style="font-size:14px;"></i> ' +
                            value;
                        } else if (FILE_EXT == 'pptx' || FILE_EXT == 'ppt') {
                          value =
                            '<i class="far fa-file-powerpoint" style="font-size:14px;"></i> ' +
                            value;
                        } else if (FILE_EXT == 'txt') {
                          value =
                            '<i class="far fa-file-alt" style="font-size:14px;"></i> ' +
                            value;
                        } else if (
                          FILE_EXT == 'jpg' ||
                          FILE_EXT == 'jpeg' ||
                          FILE_EXT == 'png' ||
                          FILE_EXT == 'bmp' ||
                          FILE_EXT == 'gif'
                        ) {
                          value =
                            '<i class="far fa-file-image" style="font-size:14px;"></i> ' +
                            value;
                        } else {
                          value =
                            '<i class="far fa-file" style="font-size:14px;"></i> ' +
                            value;
                        }

                        if (Number(record.get('FILE_SIZE')) > 0) {
                          value =
                            value +
                            ' (' +
                            number_with_delimiter(
                              number_to_human_size(
                                Number(record.get('FILE_SIZE'))
                              )
                            ) +
                            ')';
                        }

                        return '<div class="docuLink_css">' + value + '</div>';
                      },
                    },
                    //										{
                    //											xtype: 'actioncolumn',
                    //											width: 40,
                    //											align: 'center',
                    //											menuDisabled: true,
                    //											sortable: false,
                    //											items: [
                    //												{
                    //													iconcls: 'x-form-search-trigger',
                    //													tooltip: replaceLocale('열람이력'),
                    //													style: 'margin:0 5px 0 0;',
                    //													handler: 'onOpenDocu'
                    //												}
                    //											]
                    //										},
                    {
                      xtype: 'actioncolumn',
                      text: replaceLocale('삭제'),
                      items: [
                        {
                          iconCls: 'x-fas fa-minus-square',
                          handler: function (grid, rowIndex, colIndex) {
                            grid.getSelectionModel().select(rowIndex);

                            const store = grid.getStore();
                            const record = store.getAt(rowIndex);

                            if (!record.get('ISSUE_NO')) {
                              store.remove(record);
                              return;
                            }

                            Ext.MessageBox.show({
                              title: replaceLocale('알림'),
                              msg: replaceLocale(
                                '선택한 파일을 삭제하시겠습니까?'
                              ),
                              buttons: Ext.Msg.YESNO,
                              icon: Ext.MessageBox.INFO,
                              fn: function (btn) {
                                if (btn == 'yes') {
                                  if (record) {
                                    record.set('OPMAN_CODE', gUserId);
                                    record.set('IUD', 'D');
                                    store.remove(record);
                                    store.sync({
                                      success: function () {
                                        Ext.Msg.alert(
                                          replaceLocale('알림'),
                                          replaceLocale('삭제 하였습니다.')
                                        );
                                      },
                                    });
                                  }
                                }
                              },
                            });
                          },
                          isDisabled: function (
                            view,
                            rowIndex,
                            colIndex,
                            item,
                            record
                          ) {
                            return record.data.OPMAN_CODE == gUserId
                              ? false
                              : true;
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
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
            text: replaceLocale('저장'),
            listeners: {
              click: function (btn) {
                if (!me.rRecord) {
                  return;
                }

                var form = win.down('form').getForm();
                if (!form.isValid()) {
                  Ext.Msg.alert('알림', '제목을 입력하세요.');
                  return;
                }

                if (editorFrmBP602.html.get(true) == '') {
                  Ext.Msg.alert('알림', '내용을 입력하세요.');
                  return;
                }

                if (form.findField('COMMENT_NO').value == '') {
                  Ext.MessageBox.show({
                    title: replaceLocale(TITLE_INFO),
                    msg: replaceLocale(MESSAGE_REG_QUESTION),
                    buttons: Ext.Msg.YESNO,
                    icon: Ext.MessageBox.INFO,
                    fn: function (msg) {
                      if (msg == 'yes') {
                        me.onReg_Comment(form);
                      }
                    },
                  });
                } else {
                  Ext.MessageBox.show({
                    title: replaceLocale(TITLE_INFO),
                    msg: replaceLocale(MESSAGE_REG_QUESTION),
                    buttons: Ext.Msg.YESNO,
                    icon: Ext.MessageBox.INFO,
                    fn: function (msg) {
                      if (msg == 'yes') {
                        me.onModify_Comment(form);
                      }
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
              click: function (btn) {
                win.close();
              },
            },
          },
        ],
      },
    });
    win.show();
    win.on('close', function () {
      me.onView();
    });
  },

  onReg_Comment: function (form) {
    var me = this;

    const store = Ext.create('Ext.data.Store', {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreMax_11',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });
    store.load({
      params: {
        ISSUE_NO: me.rRecord.data.ISSUE_NO,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          const record = {
            ISSUE_NO: me.rRecord.data.ISSUE_NO,
            COMMENT_NO: records[0].data.COMMENT_NO,
            COMMENT_TITLE: form.findField('COMMENT_TITLE').value,
            COMMENT: editorFrmBP602.html.get(true),
            OPMAN_CODE: gUserId,
            IUD: 'IU',
          };

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/W0045/jvFrmBP602_01_04_IUD',
            method: 'POST',
            params: {
              data: Ext.util.JSON.encode(record),
            },
            success: function (response) {
              me.onReg_File(form, records[0].data.COMMENT_NO);
            },
            failure: function () {
              Ext.Msg.alert(
                replaceLocale('알림'),
                replaceLocale(
                  '저장하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
                )
              );
              return;
            },
          });
        }
      },
    });
  },

  onModify_Comment: function (form) {
    var me = this;

    const record = {
      ISSUE_NO: me.rRecord.data.ISSUE_NO,
      COMMENT_NO: form.findField('COMMENT_NO').value,
      COMMENT_TITLE: form.findField('COMMENT_TITLE').value,
      COMMENT: editorFrmBP602.html.get(true),
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    };

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP602_01_04_IUD',
      method: 'POST',
      params: {
        data: Ext.util.JSON.encode(record),
      },
      success: function (response) {
        me.onReg_File(form, form.findField('COMMENT_NO').value);
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '저장하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
          )
        );
        return;
      },
    });
  },

  onReg_File: function (form, COMMENT_NO) {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_File');

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
      form.findField('COMMENT_NO').setValue(COMMENT_NO);
      me.onView_Comment(form);
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      record.set('ISSUE_NO', me.rRecord.data.ISSUE_NO);
      record.set('COMMENT_NO', COMMENT_NO);
      record.set('OPMAN_CODE', gUserId);
      record.set('IUD', 'IU');
    }

    store.sync({
      success: function () {
        showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
        form.findField('COMMENT_NO').setValue(COMMENT_NO);
        me.onView_Comment(form);
      },
    });
  },

  onView_Comment: function (form) {
    var me = this;

    const store = Ext.create('Ext.data.Store', {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP602_01_04_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });
    store.load({
      params: {
        ISSUE_NO: me.rRecord.data.ISSUE_NO,
        COMMENT_NO: form.findField('COMMENT_NO').value,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          form.loadRecord(records[0]);
        }
      },
    });
  },

  onLoad_File: function (form) {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_File');

    store.load({
      params: {
        ISSUE_NO: me.rRecord.data.ISSUE_NO,
        COMMENT_NO: form.findField('COMMENT_NO').value,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  onCellClick_Comment: function (
    view,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts
  ) {
    var me = this;

    const dataIndex = view.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'COMMENT_NO') {
      if (record.data.OPMAN_CODE == gUserId) {
        var tabPanel = Ext.getCmp('ContentPanel');
        onCreateTap('FrmBP602_01', '게시글 보기');
        tabPanel
          .getActiveTab()
          .down('#cp_Depth')
          .setHtml(
            '<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i><li>' +
              me.getView().title +
              '</li><li>게시글 보기</li></ul>'
          );
        tabPanel.getActiveTab().getController().rRecord = record;
        tabPanel.getActiveTab().getController().onView();
      } else {
        var tabPanel = Ext.getCmp('ContentPanel');
        onCreateTap('FrmBP602_02', '게시글 보기');
        tabPanel
          .getActiveTab()
          .down('#cp_Depth')
          .setHtml(
            '<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i><li>' +
              me.getView().title +
              '</li><li>게시글 보기</li></ul>'
          );
        tabPanel.getActiveTab().getController().rRecord = record;
        tabPanel.getActiveTab().getController().onView2();
      }
    }
  },
});
