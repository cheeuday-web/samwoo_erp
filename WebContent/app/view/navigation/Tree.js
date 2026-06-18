var vCheck = false;
Ext.define('iPlusERP.view.navigation.Tree', {
  extend: 'Ext.tree.TreePanel',
  xtype: 'Tree',
  cls: 'my-cool-tree',
  rootVisible: true,
  useArrows: true,
  viewConfig: {
    loadMask: false,
  },
  store: gTree,
  tbar: {
    // ui: 'footer',
    style: 'background-color:#32404E',
    items: [
      {
        xtype: 'combo',
        minChars: 2, // ★ 이 줄을 추가하세요!
        store: Ext.create('Ext.data.Store', {
          autoLoad: true,
          proxy: {
            type: 'ajax',
            url:
              Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_AllMenu',
            extraParams: {
              SYS_ID: window.localStorage.getItem('sysId'),
              LANG_CD: window.localStorage.getItem('lang'),
              USR_ID: window.sessionStorage.getItem('loginFlagUser'),
            },
            reader: {
              type: 'json',
              rootProperty: 'data',
            },
          },
        }),
        // store: {
        // 	type: 'form-forum-posts',
        // 	pageSize: 10
        // },
        emptyText: replaceLocale('메뉴를 검색하세요.'),
        queryMode: 'remote',
        displayField: 'PNAME',
        valueField: 'MYCODE',
        editable: true,
        inputType: 'search',
        width: '100%',
        listConfig: {
          loadingText: replaceLocale('검색중...'),
          emptyText: replaceLocale('일치하는 메뉴가 없습니다.'),

          itemSelector: '.search-item',

          // Custom rendering template for each item
          itemTpl: ['<i class="fas fa-search"></i> {PNAME}'],
        },
        listeners: {
          select: function (cbo, record) {
            onCreateTapMove(
              record.get('FORMNAME'),
              record.get('PNAME'),
              record.get('MOCODE'),
              record.get('MYCODE')
            );

            cbo.setValue(null);
          },
        },
      },
    ],
  },
  listeners: {
    onStoreReload: function () {
      var me = this;

      me.getStore().reload();
    },
    itemcontextmenu: function (dataview, record, item, index, e, eOpts) {
      var me = this;

      e.stopEvent();

      this.menu = '';

      if (!this.menu) {
        this.menu =
          gMocode != 'ROOT'
            ? Ext.create('iPlusERP.view.common.ContextMenu.Tree_ContextMenu')
            : Ext.create('iPlusERP.view.common.ContextMenu.Tree_ContextMenu2');
      }
      this.menu.showAt(e.getXY());
    },
    afteritemexpand: function (node, index, item, eOpts) {
      vCheck = true;
      this.getSelectionModel().select(index);
    },
    afteritemcollapse: function (node, index, item, eOpts) {
      this.getSelectionModel().select(index);
    },
  },
});
