Ext.define('iPlusERP.ux.button.CloseButton', {
	extend: 'Ext.button.Button',
    alias: 'widget.closeButton',
    itemId: 'onClose',
    text: window.localStorage.getItem('lang') == 'ko_KR' ? '닫기' : 'Close',
    iconCls: 'x-fas fa-times',
    ui: 'default-small',
    initComponent: function(){
        var me = this;
        me.callParent(arguments);
    },
    listeners: {
        click: function (btn) {

            if (btn.up('window')) {
                btn.up('window').close();
            } 
            
            if (btn.up('tabpanel')) {
                btn.up('tabpanel').getTabBar().closeTab(btn.up('panel').tab);
            } 
        },
        render: function(btn) {
            btn.setText(replaceLocale('닫기'));
        }
    }
});