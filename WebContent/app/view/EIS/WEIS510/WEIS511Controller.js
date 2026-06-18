Ext.define('iPlusERP.view.WEIS510.WEIS511Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WEIS511',

  init: function () {
    this.control({
      WEIS511: {
        boxready: 'onBoxReady',
      },
      menu: {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'menu datefield': {
        focusenter: this.onFocusEnter,
      },
      'menu textfield': {
        focusenter: this.onFocusEnter,
      },
      'WEIS511 textfield': {
        specialkey: this.onKeyPress,
      },
      'WEIS511 button': {
        click: this.onBtn_Click,
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    // me.onView();
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      me.onView();
    }
  },

  onView: function () {
    var me = this;

    const store = me.getViewModel().getStore('lotTraceStore');
    var plantField = me.getView().down('#cboPlant');
    var searchField = me.getView().down('#tf_Search');
    var plantValue = plantField ? plantField.getValue() : '';
    var searchValue = searchField ? searchField.getValue() : '';
    var plantCode = Ext.isArray(plantValue)
      ? plantValue.join(',')
      : plantValue || '';
    store.load({
      params: {
        FACTORY_CODE: typeof gFactoryCode !== 'undefined' ? gFactoryCode : '',
        DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        PLANT_CODE: plantCode,
        SEARCH_NAME: searchValue || '',
        OPMAN_CODE: typeof gUserId !== 'undefined' ? gUserId : '0000',
      },
      callback: function (records, operation, success) {
        if (success) {
          // console.log('데이터 로드 성공, 레코드 수:', records.length);
        } else {
          // console.error('데이터 로드 실패:', operation.getError());
        }
      },
    });
  },

  /**
   * 좌측 Tree 선택 변경 이벤트 - orgchart 렌더링
   */
  onTreeSelectionChange: function (selModel, selected) {
    var me = this,
      view = me.getView(),
      orgChartPanel = view.lookup('orgChartPanel'),
      store = view.getViewModel().getStore('lotTraceStore');

    // console.log('onTreeSelectionChange called, selected:', selected);

    if (selected && selected.length > 0) {
      var selectedNode = selected[0];
      // console.log('Selected node:', selectedNode);

      // OrgChart 렌더링
      if (orgChartPanel) {
        me.drawOrgChart(store, selectedNode);
      } else {
        console.error('orgChartPanel을 찾을 수 없습니다.');
      }
    }
  },

  /**
   * 노드와 그 부모들을 모두 확장
   */
  expandNodePath: function (node) {
    var path = [];
    var current = node;

    // 루트까지 경로 수집
    while (current && !current.isRoot()) {
      path.unshift(current);
      current = current.parentNode;
    }

    // 경로의 모든 노드 확장
    Ext.Array.each(path, function (n) {
      if (n.parentNode) {
        n.parentNode.expand();
      }
    });
  },

  /**
   * Tree 툴팁 렌더러
   */
  onTreeTooltip: function (component, tooltip, node, element, event) {
    var data = node.data.data;
    var lotInfo = data.MAT_LOT_INFO || data.PROD_LOT_INFO || '-';
    var prodDate = data.PROD_DATE
      ? Ext.Date.format(data.PROD_DATE, 'Y-m-d')
      : '-';
    var qty = !Ext.isEmpty(data.OUTPUT_QTY) ? data.OUTPUT_QTY : data.PROD_QTY;
    var info = [
      '<b>품목명:</b> ' + (data.MATERIAL_NAME || '-'),
      '<b>품목코드:</b> ' + (data.MATERIAL_CODE || '-'),
      '<b>규격:</b> ' + (data.MATERIAL_SPEC || '-'),
      '<b>LOT번호:</b> ' + lotInfo,
      '<b>투입일:</b> ' + prodDate,
      '<b>수량:</b> ' + (Ext.isEmpty(qty) ? '-' : qty),
      '<b>추적구분:</b> ' +
        (data.traceType === 'output'
          ? '산출'
          : data.traceType === 'input'
            ? '투입'
            : '-'),
      '<b>레벨:</b> ' + (data.LEVLE_SEQ || '-'),
    ];

    tooltip.setHtml(info.join('<br>'));
  },

  /**
   * Tree 노드 클릭 이벤트
   */
  onNodeClick: function (chart, record, node, event) {
    // console.log('Selected node:', record.getData());

    // 노드 상세 정보 표시
    var data = record.getData();
    var lotInfo = data.MAT_LOT_INFO || data.PROD_LOT_INFO || '-';
    var prodDate = data.PROD_DATE
      ? Ext.Date.format(data.PROD_DATE, 'Y-m-d')
      : '-';
    var qty = !Ext.isEmpty(data.OUTPUT_QTY) ? data.OUTPUT_QTY : data.PROD_QTY;
    var info = [
      '<b>품목명:</b> ' + (data.MATERIAL_NAME || '-'),
      '<b>품목코드:</b> ' + (data.MATERIAL_CODE || '-'),
      '<b>규격:</b> ' + (data.MATERIAL_SPEC || '-'),
      '<b>LOT번호:</b> ' + lotInfo,
      '<b>투입일:</b> ' + prodDate,
      '<b>수량:</b> ' + (Ext.isEmpty(qty) ? '-' : qty),
      '<b>추적구분:</b> ' +
        (data.traceType === 'output'
          ? '산출'
          : data.traceType === 'input'
            ? '투입'
            : '-'),
      '<b>레벨:</b> ' + (data.LEVLE_SEQ || '-'),
    ];

    Ext.Msg.alert('노드 상세 정보', info.join('<br>'));
  },

  /**
   * OrgChart 그리기
   */
  drawOrgChart: function (store, selectedNode) {
    var me = this;
    var view = me.getView();
    var orgChartPanel = view.lookup('orgChartPanel');

    if (!orgChartPanel) {
      // console.error('orgChartPanel을 찾을 수 없습니다.');
      return;
    }

    // Google Charts 라이브러리 로드 확보
    me.ensureGoogleChartsLoaded(function () {
      // console.log('Google Charts 로드 완료');
      me.renderOrgChart(store, orgChartPanel, selectedNode);
    });
  },

  /**
   * Google Charts 라이브러리 로드 확인
   */
  ensureGoogleChartsLoaded: function (callback) {
    // 이미 로드되어 있는 경우
    if (
      typeof google !== 'undefined' &&
      google.visualization &&
      google.visualization.OrgChart
    ) {
      // console.log('Google Charts 이미 로드됨');
      this.injectOrgChartStyles();
      callback();
      return;
    }

    // console.log('Google Charts 로드 중...');

    // 스크립트 로드
    var script = document.createElement('script');
    script.src = 'https://www.gstatic.com/charts/loader.js';
    var me = this;
    script.onload = function () {
      console.log('Google Charts 로더 스크립트 로드 완료');
      google.charts.load('current', { packages: ['orgchart'] });
      google.charts.setOnLoadCallback(function () {
        // console.log('OrgChart 패키지 로드 완료');
        me.injectOrgChartStyles();
        callback();
      });
    };
    script.onerror = function () {
      console.error('Google Charts 스크립트 로드 실패');
    };
    document.head.appendChild(script);
  },

  /**
   * OrgChart CSS 동적 주입
   */
  injectOrgChartStyles: function () {
    // 이미 주입되었는지 확인
    if (document.getElementById('orgchart-custom-styles')) {
      return;
    }

    var style = document.createElement('style');
    style.id = 'orgchart-custom-styles';
    style.type = 'text/css';
    style.textContent = `
      .google-visualization-orgchart-node-medium {
        font-size: 0.8em;
        border: none;
      }
    `;
    document.head.appendChild(style);
  },

  /**
   * OrgChart 실제 렌더링
   */
  renderOrgChart: function (store, orgChartPanel, selectedNode) {
    var me = this;

    // console.log('renderOrgChart 시작');

    // orgChartPanel DOM 요소 확인
    var el = orgChartPanel.getEl();
    if (!el) {
      console.error('orgChartPanel DOM 요소 없음');
      return;
    }

    var orgChartDiv = el.dom.querySelector('#orgchart');
    if (!orgChartDiv) {
      console.error('#orgchart DIV 요소 없음');
      orgChartPanel.setHtml(
        '<div id="orgchart" style="width: 100%; height: 100%;"></div>',
      );
      orgChartDiv = el.dom.querySelector('#orgchart');
    }

    // HTML 내용 초기화
    orgChartDiv.innerHTML = '';

    // 데이터 테이블 생성
    var data = new google.visualization.DataTable();
    data.addColumn('string', 'LOT');
    data.addColumn('string', 'Parent');

    var rows = [];
    var drawn = {};
    var rootNode = selectedNode || store.getRootNode();

    // console.log('선택된 루트 노드:', rootNode.get('MATERIAL_NAME'));

    // 루트 노드 처리
    if (!rootNode.isRoot()) {
      var nodeId = rootNode.get('id');
      var nodeLot =
        rootNode.get('MAT_LOT_INFO') || rootNode.get('PROD_LOT_INFO');
      var nodeName = rootNode.get('MATERIAL_NAME');
      if (!nodeId) {
        nodeId = nodeLot || nodeName;
      }
      var traceType = rootNode.get('traceType');
      var productType = rootNode.get('productType');
      var flagName = rootNode.get('MATERIAL_FLAG_NAME');
      var badgeClass = me.getBadgeClass(traceType, productType, flagName);
      var badgeText = me.getBadgeText(traceType, productType, flagName);
      var statusClass = me.getStatusClass(traceType, productType, flagName);

      var htmlContent = me.createNodeHTML(
        nodeId,
        rootNode,
        badgeClass,
        badgeText,
        statusClass,
      );

      rows.push([
        {
          v: nodeId,
          f: htmlContent,
        },
        '',
      ]);
      drawn[nodeId] = true;
    }

    // 자식 노드들 처리
    rootNode.cascadeBy(function (node) {
      if (node === rootNode) return; // 루트 노드는 스킵
      if (node.isRoot()) return;

      var nodeId = node.get('id');
      var nodeLot = node.get('MAT_LOT_INFO') || node.get('PROD_LOT_INFO');
      var nodeName = node.get('MATERIAL_NAME');
      if (!nodeId) {
        nodeId = nodeLot || nodeName;
      }
      if (drawn[nodeId]) return; // 중복 제거

      var parentNode = node.parentNode;
      var parentId = '';

      if (parentNode && parentNode !== rootNode && !parentNode.isRoot()) {
        parentId = parentNode.get('id');
        var parentLot =
          parentNode.get('MAT_LOT_INFO') || parentNode.get('PROD_LOT_INFO');
        var parentName = parentNode.get('MATERIAL_NAME');
        if (!parentId) {
          parentId = parentLot || parentName;
        }
      } else if (parentNode === rootNode) {
        parentId = rootNode.get('id');
        var rootLot =
          rootNode.get('MAT_LOT_INFO') || rootNode.get('PROD_LOT_INFO');
        var rootName = rootNode.get('MATERIAL_NAME');
        if (!parentId) {
          parentId = rootLot || rootName;
        }
      }

      var traceType = node.get('traceType');
      var productType = node.get('productType');
      var flagName = node.get('MATERIAL_FLAG_NAME');
      var badgeClass = me.getBadgeClass(traceType, productType, flagName);
      var badgeText = me.getBadgeText(traceType, productType, flagName);
      var statusClass = me.getStatusClass(traceType, productType, flagName);

      var htmlContent = me.createNodeHTML(
        nodeId,
        node,
        badgeClass,
        badgeText,
        statusClass,
      );

      rows.push([
        {
          v: nodeId,
          f: htmlContent,
        },
        parentId,
      ]);
      drawn[nodeId] = true;
    });

    // console.log('생성된 행 수:', rows.length);

    // 데이터가 없는 경우
    if (rows.length === 0) {
      // console.warn('표시할 데이터 없음');
      rows.push([
        {
          v: 'NO_DATA',
          f: '<div class="lot-card status-normal"><div class="lot-body" style="padding: 20px; text-align: center;">데이터가 없습니다.</div></div>',
        },
        '',
      ]);
    }

    data.addRows(rows);

    var options = {
      allowHtml: true,
      size: 'medium',
    };

    try {
      // console.log('OrgChart 렌더링 시작');
      var chart = new google.visualization.OrgChart(orgChartDiv);
      chart.draw(data, options);
      // console.log('OrgChart 렌더링 완료');
    } catch (e) {
      // console.error('OrgChart 렌더링 오류:', e);
      orgChartDiv.innerHTML =
        '<div style="padding: 20px; color: red;">OrgChart 렌더링 실패: ' +
        e.message +
        '</div>';
    }
  },

  /**
   * 배지 클래스 반환 (FLAG_NAME 기준)
   */
  getBadgeClass: function (traceType, productType, flagName) {
    // MATERIAL_FLAG_NAME을 우선적으로 사용 (원재료, 부재료, 사급자재, 제품, 조립품)
    if (flagName === '원재료') {
      return 'badge-raw';
    } else if (flagName === '부재료') {
      return 'badge-sub';
    } else if (flagName === '사급자재') {
      return 'badge-consigned';
    } else if (flagName === '제품') {
      return 'badge-product';
    } else if (flagName === '조립품') {
      return 'badge-assembly';
    }

    // fallback: productType 기반
    if (productType === 'raw') {
      return 'badge-raw';
    } else if (productType === 'semi') {
      return 'badge-semi';
    } else if (productType === 'finish') {
      return 'badge-finish';
    }

    // fallback: traceType 기반
    if (traceType === 'input') {
      return 'badge-raw';
    } else if (traceType === 'output') {
      return 'badge-finish';
    } else {
      return 'badge-semi';
    }
  },

  /**
   * 배지 텍스트 반환 (FLAG_NAME 기준)
   */
  getBadgeText: function (traceType, productType, flagName) {
    // MATERIAL_FLAG_NAME을 우선적으로 사용 (원재료, 부재료, 사급자재, 제품, 조립품)
    if (flagName) {
      return flagName;
    }

    // fallback: productType 기반
    if (productType === 'raw') {
      return '원자재';
    } else if (productType === 'semi') {
      return '반제품';
    } else if (productType === 'finish') {
      return '완제품';
    }

    // fallback: traceType 기반
    if (traceType === 'input') {
      return '투입';
    } else if (traceType === 'output') {
      return '산출';
    } else {
      return '진행중';
    }
  },

  /**
   * 상태 클래스 반환 (FLAG_NAME 기준)
   */
  getStatusClass: function (traceType, productType, flagName) {
    // MATERIAL_FLAG_NAME을 우선적으로 사용 (원재료, 부재료, 사급자재, 제품, 조립품)
    if (flagName === '원재료') {
      return 'status-raw';
    } else if (flagName === '부재료') {
      return 'status-sub';
    } else if (flagName === '사급자재') {
      return 'status-consigned';
    } else if (flagName === '제품') {
      return 'status-product';
    } else if (flagName === '조립품') {
      return 'status-assembly';
    }

    // fallback: productType 기반
    if (productType === 'raw') {
      return 'status-raw';
    } else if (productType === 'semi') {
      return 'status-semi';
    } else if (productType === 'finish') {
      return 'status-finish';
    }

    // fallback: traceType 기반
    if (traceType === 'input' || traceType === 'output') {
      return 'status-normal';
    } else {
      return 'status-wip';
    }
  },

  /**
   * 노드 HTML 생성
   */
  createNodeHTML: function (nodeId, node, badgeClass, badgeText, statusClass) {
    var materialCode = node.get('MATERIAL_CODE') || '-';
    var materialName = node.get('MATERIAL_NAME') || '-';
    var prodDate = node.get('PROD_DATE') || '';
    var inputDate = node.get('INPUT_DATE') || '';
    var customerName = node.get('CUSTOMER_NAME') || '-';
    var outputQty = node.get('OUTPUT_QTY');
    var prodQty = node.get('PROD_QTY');
    var lotInfo = node.get('LOT_INFO') || '-';
    var traceType = node.get('traceType');
    var levelSeq = node.get('LEVEL_NO') || '-';

    var safeMaterialCode = Ext.String.htmlEncode(materialCode);
    var safeMaterialName = Ext.String.htmlEncode(materialName);
    var safeLotInfo = Ext.String.htmlEncode(lotInfo);
    var safeCustomerName = Ext.String.htmlEncode(customerName);

    // 일자 포맷팅 (YYYY-MM-DD 형식만 있으면 시간 없이 표시)
    var formattedDate = Ext.util.Format.date(prodDate, 'Y-m-d');
    var formattedInputDate = Ext.util.Format.date(inputDate, 'Y-m-d');
    // if (prodDate && prodDate.length >= 8) {
    //   formattedDate =
    //     prodDate.substring(0, 4) +
    //     '-' +
    //     prodDate.substring(4, 6) +
    //     '-' +
    //     prodDate.substring(6, 8);
    // }

    // 투입자재인지 산출자재인지 구분
    var isInput = levelSeq === '1' ? 'input' : 'output';
    var dateLabel = levelSeq === '1' ? '투입일' : '생산일';
    var qtyLabel = levelSeq === '1' ? '투입량' : '생산량';
    var qtyValue = levelSeq === '1' ? outputQty : prodQty;
    var qtyStr = !Ext.isEmpty(qtyValue)
      ? Ext.util.Format.number(qtyValue, '0,000.##')
      : '-';

    // 레벨 배지 클래스
    var levelBadgeClass = 'level-badge level-' + levelSeq;

    // 입고일과 매입처 추가 (레벨 1인 경우만)
    var additionalInfo = '';
    if (levelSeq === '1') {
      additionalInfo = `
          <div class="lot-info-row">
            <span class="lot-label">입고일</span>
            <span class="lot-value date">${formattedInputDate}</span>
          </div>
          <div class="lot-info-row">
            <span class="lot-label">매입처</span>
            <span class="lot-value">${safeCustomerName}</span>
          </div>
      `;
    }

    var htmlContent = `
      <div class="lot-card ${statusClass}">
        <div class="lot-header">
          <span class="lot-number">${safeLotInfo}</span>
          <div class="lot-badges">
            <span class="lot-badge ${badgeClass}">${badgeText}</span>
            <span class="${levelBadgeClass}">L${levelSeq}</span>
          </div>
        </div>
        <div class="lot-title">
          <div class="lot-name" title="${safeMaterialName}">${safeMaterialName}</div>
          <div class="lot-code">${safeMaterialCode}</div>
        </div>
        <div class="lot-body">
          ${additionalInfo}
          <div class="lot-info-row">
            <span class="lot-label">${dateLabel}</span>
            <span class="lot-value date">${formattedDate}</span>
          </div>
          <div class="lot-info-row qty-row">
            <span class="lot-label">${qtyLabel}</span>
            <span class="lot-value qty ${isInput}">${qtyStr}</span>
          </div>
        </div>
      </div>
    `;
    return htmlContent;
  },

  /**
   * 모두 펼치기
   */
  onExpandAll: function () {
    var view = this.getView();
    var tree = view.lookup('lotTree');
    var treeStore = tree.getStore();

    // 좌측 트리 모두 확장
    treeStore.getRootNode().cascadeBy(function (node) {
      node.expand();
    });
  },

  /**
   * 모두 접기
   */
  onCollapseAll: function () {
    var view = this.getView();
    var tree = view.lookup('lotTree');
    var treeStore = tree.getStore();

    // 좌측 트리 모두 접기 (1단계만 표시)
    treeStore.getRootNode().cascadeBy(function (node) {
      if (!node.isRoot() && node.parentNode !== treeStore.getRootNode()) {
        node.collapse();
      }
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 접수일 적용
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
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '투입일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
    } else {
      if (gubun == '01') {
        fromDate.setDate(fromDate.getDate() - 1);
      } else if (gubun == '02') {
        fromDate.setDate(fromDate.getDate() - 7);
      } else if (gubun == '03') {
        fromDate.setMonth(fromDate.getMonth() - 1);
      } else if (gubun == '04') {
        fromDate.setFullYear(fromDate.getFullYear() - 1);
      } else if (gubun == '05') {
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);

      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();
      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(fromDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(toDate, 'Y/m/d');
    }

    btn.setText(settingText);

    me.onView();
  },

  onView_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue().length > 0) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항'),
      );

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
  },

  onMenu_Show: function (menu, item) {
    var me = this;
    var btn = menu.up('button');
    if (btn && !btn.ytype) return;
    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;
    var btn = menu.up('button');
    if (btn && !btn.ytype) return;

    if (
      item &&
      item.isXType &&
      (item.isXType('textfield') || item.isXType('datefield'))
    ) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onMenu_Hide: function (menu) {
    var me = this;
    me.rClickField = null;
  },

  onFocusEnter: function (field) {
    var me = this;
    var btn = field.up('button');
    if (btn && !btn.ytype) return;

    // 이미 포커스된 경우 중복 호출 방지
    if (me.rClickField && me.rClickField !== field) {
      me.rClickField.focus();
      return;
    }
  },
});
