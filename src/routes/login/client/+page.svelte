<div>
    <script src="https://unpkg.com/@vkid/sdk@<3.0.0/dist-sdk/umd/index.js"></script>
    <script type="text/javascript">
      if ('VKIDSDK' in window) {
        const VKID = window.VKIDSDK;
  
        VKID.Config.init({
          app: 54074210,
          redirectUrl: 'https://vk.yababay.me/auth',
          responseMode: VKID.ConfigResponseMode.Callback,
          source: VKID.ConfigSource.LOWCODE,
          scope: 'messages', // Заполните нужными доступами по необходимости
        });
  
        const oneTap = new VKID.OneTap();
  
        oneTap.render({
          container: document.currentScript.parentElement,
          showAlternativeLogin: true
        })
        .on(VKID.WidgetEvents.ERROR, vkidOnError)
        .on(VKID.OneTapInternalEvents.LOGIN_SUCCESS, function (payload) {
          const code = payload.code;
          const deviceId = payload.device_id;
  
          VKID.Auth.exchangeCode(code, deviceId)
            .then(vkidOnSuccess)
            .catch(vkidOnError);
        });
      
        function vkidOnSuccess(data) {
          // Обработка полученного результата
          console.log(data)
        }
      
        function vkidOnError(error) {
          // Обработка ошибки
          console.log(error)
        }
      }
    </script>
  </div>