from importlib.metadata import version

from bulletjournal_controller import __version__
from bulletjournal_controller.api import create_app


def test_app_reports_installed_version(instance_root, server_config) -> None:
    app = create_app(instance_root=instance_root, server_config=server_config)

    assert app.version == __version__ == version('bulletjournal-controller')
