Ext.define('iPlusERP.view.CO.WCO800.WCO801', {
  extend: 'Ext.form.Panel',
  xtype: 'WCO801',
  title: '사용자정의 페이지 설정',
  controller: 'WCO801',
  viewModel: {
    type: 'WCO801_ST',
  },
  layout: {
    type: 'vbox',
    align: 'stretch',
  },
  dockedItems: [
    {
      xtype: 'commonToolbar2',
    },
  ],

  tbar: [
    {
      xtype: 'fieldset',
      flex: 1,
      title: replaceLocale('상세검색'),
      collapsible: true,
      layout: {
        type: 'hbox',
        align: 'stretch',
      },
      defaults: {
        anchor: '100%',
        flex: 1,
        fieldDefaults: {
          labelSeparator: '',
        },
      },
      items: [
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          defaults: {
            margin: '0 10 5 0',
          },
          items: [
            {
              xtype: 'textfield',
              itemId: 'tfMngNo',
              fieldLabel: replaceLocale('관리번호'),
              enableKeyEvents: true,
            },
            {
              xtype: 'textfield',
              itemId: 'tfRegUser',
              fieldLabel: replaceLocale('작성자'),
              enableKeyEvents: true,
            },
            {
              xtype: 'textfield',
              itemId: 'tfTitle',
              fieldLabel: replaceLocale('제목'),
              enableKeyEvents: true,
            },
          ],
        },
      ],
    },
  ],

  items: [
    {
      flex: 1,
      layout: {
        type: 'border',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'gridpanel',
          itemId: 'grid_01',
          width: 360,
          region: 'west',
          split: true,
          bind: {
            store: '{store_01}',
          },
          stateId: 'WCO801_gridMainInfor',
          //					viewConfig: {
          //						enableTextSelection: true,
          //						emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
          //						getRowClass: function (record) {
          //							return (record.get('DELETE_FLAG') == '0') ? '' : 'boldText3';
          //						}
          //					},
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'SLIDE_NO',
              text: replaceLocale('관리번호'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'SLIDE_TYPE_NAME',
              text: replaceLocale('구분'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'SLIDE_TITLE',
              text: replaceLocale('제목'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'OPTIME',
              text: replaceLocale('작성일'),
              format: 'Y/m/d H:i',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'BASE_NAME',
              text: replaceLocale('작성자'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'TV_CNT',
              text: replaceLocale('사용'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'TV_NAME',
              text: replaceLocale('사용중TV목록'),
            },
          ],
        },
        {
          xtype: 'form',
          itemId: 'formMain',
          flex: 1,
          title: 'TV상세정보',
          region: 'center',
          bodyPadding: 5,
          scrollable: true,
          items: [
            {
              xtype: 'container',
              padding: '10 0 0 10',
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'tfSlideNo',
                  name: 'SLIDE_NO',
                  fieldLabel: '관리번호',
                  readOnly: true,
                },
                {
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  margin: '0 0 1 0',
                  items: [
                    {
                      xtype: 'textfield',
                      itemId: 'field_02',
                      name: 'BASE_NAME',
                      fieldLabel: '작 성 자',
                      readOnly: true,
                      listeners: {
                        afterrender: function () {
                          this.setValue(gBaseName);
                        },
                      },
                    },
                    {
                      padding: '0 25 0 0',
                    },
                    {
                      xtype: 'textfield',
                      reference: 'field_03',
                      name: 'OPTIME',
                      fieldLabel: '작성일',
                      cls: 'fielsetF003_02',
                      fieldCls: 'textfieldCls',
                      labelSeparator: '',
                      labelWidth: 60,
                      width: 220,
                      readOnly: true,
                      renderer: function (value) {
                        if (value.replace(/\s/g, '') != '') {
                          value =
                            value.substring(0, 4) +
                            '-' +
                            value.substring(4, 6) +
                            '-' +
                            value.substring(6, 8);
                        }
                        return value;
                      },
                    },
                  ],
                },
                {
                  xtype: 'textfield',
                  itemId: 'tfSlideTitle',
                  name: 'SLIDE_TITLE',
                  fieldLabel: '제 목',
                  allowBlank: false,
                  width: '100%',
                },
              ],
            },
            {
              xtype: 'component',
              flex: 1,
              html: ['<div name="SLIDE_CNT" id="editorWCO801"></div>'],
              listeners: {
                boxready: function () {
                  let locale = window.localStorage
                    .getItem('lang')
                    .substring(0, 2);
                  if (locale == 'zh') {
                    locale = 'zh_cn';
                  }

                  editorWCO801 = new FroalaEditor('#editorWCO801', {
                    key: Ext.manifest.froalaKey,
                    attribution: false,
                    charCounterCount: false,
                    // placeholderText: '소개를 입력하세요.',
                    height: 600,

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
          ],
        },
        //				{
        //					flex: 1,
        //					layout: {
        //						type: 'vbox',
        //						align: 'stretch'
        //					},
        //					region: 'center',
        //					scrollable: true,
        //					items: [
        //						{
        //							xtype: 'form',
        //							itemId: 'formMain',
        //							title: replaceLocale('TV화면 상세정보'),
        //							minWidth: 1200,
        //							bodyPadding: 5,
        //							items: [
        //								{
        //									xtype: 'fieldcontainer',
        //									flex: 1,
        //									layout: {
        //										type: 'vbox',
        //										align: 'stretch'
        //									},
        //									items: [
        //										{
        //											xtype: 'fieldcontainer',
        //											flex: 1,
        //											layout: {
        //												type: 'hbox',
        //												align: 'stretch'
        //											},
        //											items: [
        //												{
        //													xtype: 'fieldcontainer',
        //													flex: 1,
        //													layout: {
        //														type: 'hbox',
        //														align: 'stretch'
        //													},
        //													defaults: {
        //														margin: '0 10 0 0'
        //													},
        //													items: [
        //														{
        //															xtype: 'textfield',
        //															name: 'CUSTOMER_CODE',
        //															itemId: 'txtCustCD',
        //															fieldLabel: replaceLocale('거래처코드'),
        //															readOnlyCls: 'fieldReadOnlyCls',
        //															readOnly: true,
        //															flex: 1
        //														}
        //													]
        //												},
        //												{
        //													xtype: 'fieldcontainer',
        //													flex: 3,
        //													layout: {
        //														type: 'hbox',
        //														align: 'stretch'
        //													},
        //													defaults: {
        //														margin: '0 10 0 0'
        //													}
        //												}
        //											]
        //										},
        //										{
        //											xtype: 'fieldcontainer',
        //											flex: 1,
        //											layout: {
        //												type: 'hbox',
        //												align: 'stretch'
        //											},
        //											items: [
        //												{
        //													xtype: 'fieldcontainer',
        //													flex: 2,
        //													layout: {
        //														type: 'hbox',
        //														align: 'stretch'
        //													},
        //													defaults: {
        //														margin: '0 10 0 0'
        //													},
        //													items: [
        //														{
        //															xtype: 'textfield',
        //															name: 'CUSTOMER_NAME',
        //															fieldLabel: replaceLocale('거래처명(한글)'),
        //															flex: 1
        //														}
        //													]
        //												},
        //												{
        //													xtype: 'fieldcontainer',
        //													flex: 1,
        //													layout: {
        //														type: 'hbox',
        //														align: 'stretch'
        //													},
        //													defaults: {
        //														margin: '0 10 0 0'
        //													},
        //													items: [
        //														{
        //															xtype: 'textfield',
        //															name: 'PRESIDENT_NAME',
        //															fieldLabel: replaceLocale('대표자명(한글)'),
        //															flex: 1
        //														}
        //													]
        //												}
        //											]
        //										},
        //										{
        //											xtype: 'fieldcontainer',
        //											flex: 1,
        //											layout: {
        //												type: 'hbox',
        //												align: 'stretch'
        //											},
        //											items: [
        //												{
        //													xtype: 'fieldcontainer',
        //													flex: 2,
        //													layout: {
        //														type: 'hbox',
        //														align: 'stretch'
        //													},
        //													defaults: {
        //														margin: '0 10 0 0'
        //													},
        //													items: [
        //														{
        //															xtype: 'textfield',
        //															name: 'CUST_NAME_ABBR',
        //															fieldLabel: replaceLocale('거래처명(약어)'),
        //															flex: 1
        //														}
        //													]
        //												},
        //												{
        //													xtype: 'fieldcontainer',
        //													flex: 1,
        //													layout: {
        //														type: 'hbox',
        //														align: 'stretch'
        //													},
        //													defaults: {
        //														margin: '0 10 0 0'
        //													},
        //													items: [
        //														{
        //															xtype: 'textfield',
        //															name: 'PRESIDENT_NAME_ENG',
        //															fieldLabel: replaceLocale('대표자명(영문)'),
        //															flex: 1
        //														}
        //													]
        //												},
        //												{
        //													xtype: 'fieldcontainer',
        //													flex: 1,
        //													layout: {
        //														type: 'hbox',
        //														align: 'stretch'
        //													},
        //													defaults: {
        //														margin: '0 10 0 0'
        //													}
        //												}
        //											]
        //										},
        //										{
        //						        			xtype: 'component',
        //						        			flex: 1,
        //						        			margin: '0 10 0 5',
        //						        			minHeight: 750,
        //											html: '<textarea name="editorWCO801" id="editorWCO801"></textarea>',
        //											listeners: {
        //												boxready: function() {
        //													CKEDITOR.replace('editorWCO801', {
        //														height: 675,
        //														resize_enabled: false,
        //														allowedContent: true,
        //														filebrowserUploadUrl: 'image/upload.jsp?' + 'realUrl=' + imageUpload
        //													});
        //
        //													CKEDITOR.on('dialogDefinition', function(ev){
        //														var dialogName = ev.data.name;
        //														var dialogDefinition = ev.data.definition;
        //
        //														switch (dialogName) {
        //															case 'image':
        //																dialogDefinition.removeContents('Link');
        //																dialogDefinition.removeContents('advanced');
        //																break;
        //														}
        //													});
        //												}
        //											}
        //						        		}
        //									]
        //								}
        //							]
        //						}
        //					]
        //				}
      ],
    },
  ],
});
