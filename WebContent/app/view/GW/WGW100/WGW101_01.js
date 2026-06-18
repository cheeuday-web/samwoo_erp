Ext.define('iPlusERP.view.GW.WGW100.WGW101_01', {
  extend: 'Ext.Panel',
  xtype: 'WGW101_01',

  controller: 'WGW101_01',
  viewModel: {
    type: 'WGW101_01',
  },

  layout: {
    type: 'vbox',
    align: 'stretch',
  },

  items: [
    {
      xtype: 'tabpanel',
      title: '&nbsp;&nbsp;전자결재',
      flex: 1,
      minHeight: 350,
      tabBarHeaderPosition: 2,
      ui: 'tabpanelCls_02',
      defaults: {
        headerBorders: false,
      },
      tools: [
        {
          xtype: 'button',
          tooltip: '새로고침',
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
          glyph: 'f2f1',
          handler: 'onFullReload',
        },
      ],
      items: [
        {
          xtype: 'grid',
          title: replaceLocale('미결함'),
          stateId: 'WGW101_01_Dash01',
          flex: 1,
          glyph: 'f0cb',
          bind: {
            store: '{dashStore_01}',
          },
          viewConfig: {
            enableTextSelection: true,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            getRowClass: function (record) {
              return record.get('OPEN_TIME') == '' ? 'boldText' : '';
            },
          },
          columns: [
            {
              text: replaceLocale('분류'),
              width: 70,
              align: 'center',
              dataIndex: 'EABUS_ABBR_NAME',
              filter: 'list',
            },
            {
              text: '<i class="fas fa-paperclip"></i>',
              dataIndex: 'DOCU_CNT',
              width: 35,
              align: 'center',
              renderer: function (value) {
                if (Number(value) > 0) {
                  value = '<i class="fas fa-paperclip"></i>';
                  return value;
                }
              },
            },
            {
              text: replaceLocale('제목'),
              dataIndex: 'EA_TITLE',
              flex: 1,
              renderer: 'onRenderer_EA_TITLE',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('보기'),
              items: [
                {
                  iconCls: 'x-fas fa-search',
                  handler: 'onViewApp',
                },
              ],
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('지출요구액'),
              dataIndex: 'PAYAMT',
              renderer: function (value) {
                if (value > 0) {
                  return Ext.util.Format.number(value, '0,000');
                }
              },
            },
            {
              text: replaceLocale('기안자'),
              dataIndex: 'REG_MAN_NAME',
              align: 'center',
            },
            {
              xtype: 'datecolumn',
              text: '기안일',
              dataIndex: 'TWF_DATE',
            },
          ],
        },
        {
          xtype: 'grid',
          title: replaceLocale('작성중'),
          stateId: 'WGW101_01_Dash04',
          flex: 1,
          glyph: 'f044',
          bind: {
            store: '{dashStore_04}',
          },
          viewConfig: {
            enableTextSelection: true,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            getRowClass: function (record) {
              return record.get('OPEN_TIME') == '' ? 'boldText' : '';
            },
          },
          columns: [
            {
              text: replaceLocale('분류'),
              width: 70,
              align: 'center',
              dataIndex: 'EABUS_ABBR_NAME',
              filter: 'list',
            },
            {
              text: '<i class="fas fa-paperclip"></i>',
              dataIndex: 'DOCU_CNT',
              width: 35,
              align: 'center',
              renderer: function (value) {
                if (Number(value) > 0) {
                  value = '<i class="fas fa-paperclip"></i>';
                  return value;
                }
              },
            },
            {
              text: replaceLocale('제목'),
              dataIndex: 'EA_TITLE',
              flex: 1,
              renderer: 'onRenderer_EA_TITLE',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('작성'),
              items: [
                {
                  iconCls: 'far fa-edit',
                  handler: 'onWriteApp',
                },
              ],
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('작성일'),
              dataIndex: 'REG_DATE',
            },
          ],
        },
        {
          xtype: 'grid',
          title: replaceLocale('진행중'),
          stateId: 'WGW101_01_Dash05',
          flex: 1,
          glyph: 'f0cb',
          bind: {
            store: '{dashStore_05}',
          },
          viewConfig: {
            enableTextSelection: true,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            getRowClass: function (record) {
              return record.get('OPEN_TIME') == '' ? 'boldText' : '';
            },
          },
          columns: [
            {
              text: replaceLocale('분류'),
              width: 70,
              align: 'center',
              dataIndex: 'EABUS_ABBR_NAME',
              filter: 'list',
            },
            {
              text: '<i class="fas fa-paperclip"></i>',
              dataIndex: 'DOCU_CNT',
              width: 35,
              align: 'center',
              renderer: function (value) {
                if (Number(value) > 0) {
                  value = '<i class="fas fa-paperclip"></i>';
                  return value;
                }
              },
            },
            {
              text: replaceLocale('제목'),
              dataIndex: 'EA_TITLE',
              flex: 1,
              renderer: 'onRenderer_EA_TITLE',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('보기'),
              items: [
                {
                  iconCls: 'x-fas fa-search',
                  handler: 'onViewApp',
                },
              ],
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('지출요구액'),
              dataIndex: 'PAYAMT',
              renderer: function (value) {
                if (value > 0) {
                  return Ext.util.Format.number(value, '0,000');
                }
              },
            },
            {
              text: replaceLocale('기안자'),
              dataIndex: 'REG_MAN_NAME',
              align: 'center',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('기안일'),
              dataIndex: 'TWF_DATE',
            },
          ],
          listeners: {
            itemdblclick: 'onItemdblclick',
          },
        },
        {
          xtype: 'grid',
          title: replaceLocale('결재함'),
          stateId: 'WGW101_01_Dash06',
          flex: 1,
          glyph: 'f0ae',
          bind: {
            store: '{dashStore_06}',
          },
          viewConfig: {
            enableTextSelection: true,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            getRowClass: function (record) {
              return record.get('OPEN_TIME') == '' ? 'boldText' : '';
            },
          },
          columns: [
            {
              text: replaceLocale('분류'),
              width: 70,
              align: 'center',
              dataIndex: 'EABUS_ABBR_NAME',
              filter: 'list',
            },
            {
              text: '<i class="fas fa-paperclip"></i>',
              dataIndex: 'DOCU_CNT',
              width: 35,
              align: 'center',
              renderer: function (value) {
                if (Number(value) > 0) {
                  value = '<i class="fas fa-paperclip"></i>';
                  return value;
                }
              },
            },
            {
              text: replaceLocale('제목'),
              dataIndex: 'EA_TITLE',
              flex: 1,
              renderer: 'onRenderer_EA_TITLE',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('보기'),
              items: [
                {
                  iconCls: 'x-fas fa-search',
                  handler: 'onViewApp',
                },
              ],
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('지출요구액'),
              dataIndex: 'PAYAMT',
              renderer: function (value) {
                if (value > 0) {
                  return Ext.util.Format.number(value, '0,000');
                }
              },
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('처리일시'),
              format: 'Y/m/d H:i',
              width: 125,
              dataIndex: 'EXE_TIME',
            },
            {
              text: replaceLocale('기안자'),
              dataIndex: 'REG_MAN_NAME',
              align: 'center',
            },
            {
              xtype: 'datecolumn',
              text: '기안일',
              dataIndex: 'TWF_DATE',
            },
          ],
        },
        {
          xtype: 'grid',
          title: replaceLocale('반송함'),
          stateId: 'WGW101_01_Dash07',
          flex: 1,
          glyph: 'f05e',
          bind: {
            store: '{dashStore_07}',
          },
          viewConfig: {
            enableTextSelection: true,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            getRowClass: function (record) {
              return record.get('OPEN_TIME') == '' ? 'boldText' : '';
            },
          },
          columns: [
            {
              text: replaceLocale('분류'),
              width: 70,
              align: 'center',
              dataIndex: 'EABUS_ABBR_NAME',
              filter: 'list',
            },
            {
              text: '<i class="fas fa-paperclip"></i>',
              dataIndex: 'DOCU_CNT',
              width: 35,
              align: 'center',
              renderer: function (value) {
                if (Number(value) > 0) {
                  value = '<i class="fas fa-paperclip"></i>';
                  return value;
                }
              },
            },
            {
              text: replaceLocale('제목'),
              dataIndex: 'EA_TITLE',
              flex: 1,
              renderer: 'onRenderer_EA_TITLE',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('보기'),
              items: [
                {
                  iconCls: 'x-fas fa-search',
                  handler: 'onViewApp',
                },
              ],
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('지출요구액'),
              dataIndex: 'PAYAMT',
              renderer: function (value) {
                if (value > 0) {
                  return Ext.util.Format.number(value, '0,000');
                }
              },
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('처리일시'),
              format: 'Y/m/d H:i',
              width: 125,
              dataIndex: 'EXE_TIME',
            },
            {
              text: replaceLocale('기안자'),
              dataIndex: 'REG_MAN_NAME',
              align: 'center',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('기안일'),
              dataIndex: 'TWF_DATE',
            },
          ],
        },
        {
          xtype: 'grid',
          title: replaceLocale('수신참조'),
          stateId: 'WGW101_01_Dash08',
          flex: 1,
          glyph: 'f2c2',
          bind: {
            store: '{dashStore_08}',
          },
          viewConfig: {
            enableTextSelection: true,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            getRowClass: function (record) {
              return record.get('OPEN_TIME') == '' ? 'boldText' : '';
            },
          },
          columns: [
            {
              text: replaceLocale('분류'),
              width: 70,
              align: 'center',
              dataIndex: 'EABUS_ABBR_NAME',
              filter: 'list',
            },
            {
              text: '<i class="fas fa-paperclip"></i>',
              dataIndex: 'DOCU_CNT',
              width: 35,
              align: 'center',
              renderer: function (value) {
                if (Number(value) > 0) {
                  value = '<i class="fas fa-paperclip"></i>';
                  return value;
                }
              },
            },
            {
              text: replaceLocale('제목'),
              dataIndex: 'EA_TITLE',
              flex: 1,
              renderer: 'onRenderer_EA_TITLE',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('보기'),
              items: [
                {
                  iconCls: 'x-fas fa-search',
                  handler: 'onViewApp',
                },
              ],
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('지출요구액'),
              dataIndex: 'PAYAMT',
              renderer: function (value) {
                if (value > 0) {
                  return Ext.util.Format.number(value, '0,000');
                }
              },
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('처리일시'),
              format: 'Y/m/d H:i',
              width: 125,
              dataIndex: 'EXE_TIME',
            },
            {
              text: replaceLocale('기안자'),
              dataIndex: 'REG_MAN_NAME',
              align: 'center',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('기안일'),
              dataIndex: 'TWF_DATE',
            },
          ],
        },
        {
          xtype: 'grid',
          title: replaceLocale('보관함'),
          flex: 1,
          iconCls: 'x-far fa-bookmark',
          bind: {
            store: '{dashStore_11}',
          },
          tbar: [
            {
              xtype: 'displayfield',
              value:
                '<i class="fas fa-info-circle"></i> ' +
                replaceLocale(
                  '보관함에서는 최근 6개월간의 데이터만 확인할 수 있으며, 그 이전 데이터는 조회되지 않습니다.'
                ),
              fieldStyle: 'color:#F44336;font-weight:bold;',
            },
            '->',
            {
              xtype: 'combobox',
              fieldLabel: replaceLocale('보관함 이동'),
              emptyText: replaceLocale('선택하세요.'),
              displayField: 'KEEP_NAME',
              valueField: 'KEEP_CODE',
              queryMode: 'local',
              bind: {
                store: '{cboStore_KEEP}',
              },
              listConfig: {
                getInnerTpl: function () {
                  return '{KEEP_NAME}{iconCls}';
                },
              },
              listeners: {
                select: 'onSelect_KEEP',
              },
            },
            {
              text: replaceLocale('보관함'),
              xtype: 'button',
              iconCls: 'x-far fa-bookmark',
              ui: 'default-small',
              handler: 'onNewFolder',
            },
          ],
          columns: [
            {
              text: replaceLocale('보관함'),
              align: 'center',
              dataIndex: 'KEEP_NAME',
              filter: 'list',
            },
            {
              text: replaceLocale('분류'),
              width: 70,
              align: 'center',
              dataIndex: 'EABUS_ABBR_NAME',
              filter: 'list',
            },
            {
              text: '<span class="x-fa fa-paperclip"></span>',
              dataIndex: 'DOCU_CNT',
              width: 35,
              align: 'center',
              renderer: function (value) {
                if (Number(value) > 0) {
                  value =
                    '<i class="fa fa-paperclip" aria-hidden="true" style="font-size:14px;"></i>';
                  return value;
                }
              },
            },
            {
              text: replaceLocale('제목'),
              flex: 1,
              dataIndex: 'EA_TITLE',
              renderer: 'onRenderer_EA_TITLE',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('보기'),
              items: [
                {
                  iconCls: 'x-fas fa-search',
                  handler: 'onViewApp',
                },
              ],
            },
            {
              text: replaceLocale('기안자'),
              align: 'center',
              dataIndex: 'REG_MAN_NAME',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('기안일'),
              dataIndex: 'TWF_DATE',
            },
          ],
          selModel: {
            selType: 'checkboxmodel',
            showHeaderCheckbox: true,
            // listeners: {
            //     select: 'onSelect',
            //     deselect: 'onDeselect'
            // }
          },
        },
      ],
    },
    {
      xtype: 'dataview',
      maxHeight: 300,
      margin: '10 0 0 0',
      bind: {
        store: '{dashStore_03}',
      },
      itemSelector: '.comment_txt',
      loadMask: false,
      scrollable: true,
      disableSelection: true,
      listeners: {
        itemdblclick: 'onViewApp_dv',
      },
      tpl: [
        '<tpl for=".">',
        '<div class="wrap_comment">',
        '<div class="comment_img"><img class="setUserImage" src="' +
          Ext.manifest.imageUrl +
          'userImage/' +
          '{OPMAN_CODE}.jpg" width="60" height="60" onError=this.src="resources/images/user.png" /><font>{LEVEL_NAME}<br>{BASE_NAME}</font></div>',
        '<div class="comment_txt">',
        '<img src="resources/images/bubble_dot.jpg">',
        '<tpl if="this.isCheck(values)==03"><div class="comment_txt01"><strong>[{EABUS_ABBR_NAME}] {EA_TITLE}</strong> <span><div class="cm_icon01">확인</div>&nbsp;{[this.substringDate(values)]}</span></div></tpl>',
        '<tpl if="this.isCheck(values)==01"><div class="comment_txt01"><strong>[{EABUS_ABBR_NAME}] {EA_TITLE}</strong> <span><div class="cm_icon02">승인</div>&nbsp;{[this.substringDate(values)]}</span></div></tpl>',
        '<tpl if="this.isCheck(values)==02"><div class="comment_txt01"><strong>[{EABUS_ABBR_NAME}] {EA_TITLE}</strong> <span><div class="cm_icon03">반송</div>&nbsp;{[this.substringDate(values)]}</span></div></tpl>',
        '<tpl if="this.isCheck(values)==05"><div class="comment_txt01"><strong>[{EABUS_ABBR_NAME}] {EA_TITLE}</strong> <span><div class="cm_icon02">합의</div>&nbsp;{[this.substringDate(values)]}</span></div></tpl>',
        '<tpl if="this.isCheck(values)==04"><div class="comment_txt01"><strong>[{EABUS_ABBR_NAME}] {EA_TITLE}</strong> <span>&nbsp;{[this.substringDate(values)]}</span></div></tpl>',
        '<div class="comment_txt02">',
        '{ANSWER_CNT}',
        '</div>',
        '</div>',
        '</div>',
        '</tpl>',
        {
          substringDate: function (values) {
            var secDate = values.ANSWER_TIME; // 문자열 or 숫자 데이터

            // 빈 값 체크
            if (!secDate || secDate.toString().replace(/\s/g, '') === '') {
              return values;
            }

            // 문자열로 변환하고 패딩 처리
            secDate = secDate.toString().padStart(14, '0');

            // YYYYMMDDHHMMSS 형태에서 각 부분 추출
            var year = parseInt(secDate.substr(0, 4));
            var month = parseInt(secDate.substr(4, 2)) - 1; // 월은 0부터 시작
            var day = parseInt(secDate.substr(6, 2));
            var hour = parseInt(secDate.substr(8, 2));
            var minute = parseInt(secDate.substr(10, 2));
            var second = parseInt(secDate.substr(12, 2));

            var targetDate = new Date(year, month, day, hour, minute, second);
            var now = new Date();

            // 날짜 차이 계산
            var todayStart = new Date(
              now.getFullYear(),
              now.getMonth(),
              now.getDate()
            );
            var targetStart = new Date(year, month, day);
            var diffDays = Math.floor(
              (todayStart.getTime() - targetStart.getTime()) /
                (1000 * 60 * 60 * 24)
            );

            if (diffDays === 0) {
              // 오늘인 경우 - 시간, 분, 초 단위로 표시
              var diffMs = now.getTime() - targetDate.getTime();

              // 미래 시간인 경우 처리
              if (diffMs < 0) {
                return '방금전';
              }

              var diffSeconds = Math.floor(diffMs / 1000);
              var diffMinutes = Math.floor(diffMs / (1000 * 60));
              var diffHours = Math.floor(diffMs / (1000 * 60 * 60));

              if (diffHours > 0) {
                values = diffHours + '시간전';
              } else if (diffMinutes > 0) {
                values = diffMinutes + '분전';
              } else if (diffSeconds > 0) {
                values = diffSeconds + '초전';
              } else {
                values = '방금전';
              }
            } else if (diffDays === 1) {
              // 어제
              values = '어제';
            } else if (diffDays === 2) {
              // 이틀전
              values = '이틀전';
            } else if (diffDays <= 7) {
              // 일주일 이내
              values = diffDays + '일전';
            } else {
              // 일주일 넘어가면 날짜 표시 (YYYY-MM-DD 형태)
              var yearStr = secDate.substr(0, 4);
              var monthStr = secDate.substr(4, 2);
              var dayStr = secDate.substr(6, 2);

              values = yearStr + '-' + monthStr + '-' + dayStr;
            }

            return values;
          },
          isCheck: function (values) {
            if (
              values.ANSWER_GBN_NAME == '승인' ||
              values.ANSWER_GBN_NAME == '합의'
            ) {
              return values.ANSWER_GBN_NAME == '승인' ? '01' : '05';
            } else if (values.ANSWER_GBN_NAME == '반송') {
              return '02';
            } else if (values.ANSWER_GBN_NAME == '확인') {
              return '03';
            } else {
              return '04';
            }
          },
        },
      ],
    },

    // ========== 새로 개선된 할 일 그리드 ==========
    {
      xtype: 'grid',
      reference: 'todoGrid',
      title:
        '📋 ' +
        replaceLocale('오늘의 할일') +
        ' <span style="color:#999;font-size:11px;">(자정 자동 리셋)</span>',
      height: 300,
      bind: {
        store: '{todoStore}',
      },
      viewConfig: {
        markDirty: false,
        stripeRows: true,
        plugins: {
          // ExtJS 6/7 방식
          gridviewdragdrop: {
            dragText: replaceLocale('드래그하여 순서 변경'),
            containerScroll: true,
            // 드래그 그룹 설정
            dragGroup: 'todoGridDDGroup',
            dropGroup: 'todoGridDDGroup',
          },
        },
        listeners: {
          drop: 'onTodoDrop',
        },
      },
      tbar: [
        {
          xtype: 'displayfield',
          value:
            '<span style="color:#2196F3;font-weight:bold;">📅 ' +
            Ext.Date.format(getServerDateSync(), 'Y년 m월 d일') +
            '</span>',
          width: 150,
          listeners: {
            render: function (field) {
              field.setValue(
                '<span style="color:#2196F3;font-weight:bold;">📅 ' +
                  Ext.Date.format(getServerDateSync(), 'Y년 m월 d일') +
                  '</span>'
              );
            },
          },
        },
        {
          text: '<i class="fas fa-plus"></i> 할일',
          ui: 'default-small',
          handler: 'onAddTodo',
        },
        {
          text: '<i class="fas fa-sticky-note"></i> 메모',
          ui: 'default-small',
          handler: 'onAddMemo',
        },
        '->',
        {
          xtype: 'checkbox',
          boxLabel: replaceLocale('완료 숨기기'),
          listeners: {
            change: 'onToggleCompleted',
          },
        },
        {
          text: '<i class="fas fa-history"></i> 히스토리',
          ui: 'default-small',
          handler: 'onShowHistory',
        },
        {
          text: '<i class="fas fa-trash"></i> 선택 삭제',
          ui: 'default-small',
          handler: 'onDeleteSelected',
        },
      ],
      columns: [
        {
          xtype: 'checkcolumn',
          text: '<i class="fas fa-check-circle"></i>',
          dataIndex: 'COMPLETED',
          renderer: function (value, meta, record) {
            return new Ext.grid.column.Check().renderer(value);
          },
          listeners: {
            checkchange: 'onTodoCheckChange',
          },
        },
        {
          text: replaceLocale('구분'),
          dataIndex: 'TODO_TYPE',
          width: 80,
          align: 'center',
          renderer: function (value) {
            return value === 'MEMO'
              ? '<span style="color:#FF9800;">📝 메모</span>'
              : '<span style="color:#2196F3;">✅ 할일</span>';
          },
        },
        {
          text: replaceLocale('우선순위'),
          dataIndex: 'PRIORITY',
          width: 80,
          align: 'center',
          renderer: function (value, meta, record) {
            if (value === 'HIGH') {
              meta.tdStyle = 'background-color:#F44336;color:#fff;';
              return '높음';
            }
            if (value === 'LOW') {
              meta.tdStyle = 'background-color:#4CAF50;color:#fff;';
              return '낮음';
            }
            if (value === 'MEDIUM') {
              meta.tdStyle = 'background-color:#FF9800;color:#fff;';
              return '보통';
            }
            // if (value === 'LOW')
            //   return '<span style="color:#4CAF50;">🟢 낮음</span>';
            // return '<span style="color:#FF9800;">🟡 보통</span>';
          },
        },
        {
          text: replaceLocale('내용'),
          dataIndex: 'TODO_CONTENT',
          flex: 1,
          align: 'left',
          renderer: function (value, meta, record) {
            var html = '';

            if (record.get('COMPLETED')) {
              html +=
                '<span style="text-decoration: line-through; color:#999;">';
            } else {
              html += '<span>';
            }

            html += Ext.String.htmlEncode(value);
            html += '</span>';

            if (record.get('MEMO') && record.get('MEMO').trim() !== '') {
              html +=
                ' <i class="fas fa-comment" style="color:#FF9800;" title="메모 있음"></i>';
            }

            return html;
          },
        },
        {
          text: replaceLocale('담당자'),
          dataIndex: 'ASSIGNEE',
          width: 100,
          align: 'center',
        },
        {
          text: replaceLocale('액션'),
          columns: [
            {
              xtype: 'actioncolumn',
              text: replaceLocale('수정'),
              items: [
                {
                  iconCls: 'fas fa-edit',
                  tooltip: replaceLocale('수정'),
                  handler: 'onEditTodo',
                },
              ],
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('메모'),
              items: [
                {
                  iconCls: 'fas fa-comment-dots',
                  tooltip: replaceLocale('메모'),
                  handler: 'onEditMemo',
                },
              ],
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('삭제'),
              items: [
                {
                  iconCls: 'fas fa-trash',
                  tooltip: replaceLocale('삭제'),
                  handler: 'onDeleteTodo',
                },
              ],
            },
          ],
        },
      ],
      selModel: {
        selType: 'checkboxmodel',
        showHeaderCheckbox: true,
        mode: 'MULTI',
      },
      listeners: {
        itemdblclick: 'onTodoItemDblClick',
      },
    },
  ],
});
